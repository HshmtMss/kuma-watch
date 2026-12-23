/**
 * 鳥獣被害防止計画の抽出データ (JSON) を自動チェックし、通ったものを
 * src/data/damage-plans/<都道府県コード>.json に書き出す。
 *
 * チェック内容:
 *   1. 数値の原本照合: JSON の数値がすべて計画書 PDF のテキスト (pdftotext -layout) に
 *      現れるか。現れない数値はエラー (読み違い・換算ミス・創作の検出)。
 *      ha→a 等の換算を extractNotes に書いた数値は、換算前の値でも照合する。
 *   2. 合計の整合: 動物別の被害額の和と、原本の合計行が合うか (合わなければ警告)。
 *   3. 推移の整合: 推移の最新年度の値と、被害の現状の値が合うか (警告)。
 *   4. 出典: sourceUrl が自治体・官公庁のドメインか (エラー)。
 *   5. ページ番号: 数値を出す項目に page があるか (警告)。
 *
 * エラー 0 件のものだけ verified: true として書き出す。警告は人が原本で確認する。
 *
 * 実行:
 *   npx tsx scripts/check-damage-plans.ts --json=<dir> --txt=<dir> --pref=31 [--write]
 *   (<dir>/<cityCode>.json と <txtdir>/<cityCode>.txt を突き合わせる)
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { DamagePlan } from "../src/lib/damage-plans";

const args = new Map<string, string>();
for (const a of process.argv.slice(2)) {
  const m = /^--([^=]+)(?:=(.*))?$/.exec(a);
  if (m) args.set(m[1], m[2] ?? "true");
}
const JSON_DIR = args.get("json");
const TXT_DIR = args.get("txt") ?? JSON_DIR;
const PREF = args.get("pref");
const WRITE = args.has("write");
if (!JSON_DIR || !PREF) {
  console.error("使い方: npx tsx scripts/check-damage-plans.ts --json=DIR --txt=DIR --pref=31 [--write]");
  process.exit(1);
}

const OFFICIAL_HOST = /(^|\.)(lg\.jp|go\.jp)$|^(www\.)?(city|town|vill|pref)\.[a-z0-9-]+\.[a-z0-9.-]+\.jp$/;
// 上の形に当てはまらない自治体の公式ドメイン (公式サイトであることを人が確認したもの)。
const OFFICIAL_HOST_EXTRA = new Set(["www.houki-town.jp", "www.iwami.gr.jp", "www1.town.chizu.tottori.jp", "www.yurihama.jp", "www.e-hokuei.net", "www.hiezu.jp", "www.daisen.jp", "www.rokkasho.jp", "www.city-yuzawa.jp", "www.city.sendai.jp", "www.kuriharacity.jp", "www.tomiya-city.miyagi.jp", "www.village.ohira.miyagi.jp", "www.vill-nakajima.jp", "www.shinchi-town.jp", "www1.city.obama.fukui.jp", "www.inacity.jp", "www.nebamura.jp", "www.vill-shimojo.jp", "www.urugi.jp", "uenomura.jp", "nanmoku.ne.jp", "www.town-ono.jp", "www.kawabe-gifu.jp", "www.hichiso.jp", "www.fuji-oyama.jp", "www.nishi.or.jp", "www.iinan.jp", "www.akitakata.jp", "www.akiota.jp", "www.jinsekigun.jp", "www.city-yanai.jp", "www.kamikatsu.jp", "www.kitagawamura.jp", "www.info.city.tsu.mie.jp", "www2.town.komono.mie.jp", "www.odaitown.jp", "www.city-nakatsu.jp", "www.bungo-ohno.jp", "www.hyugacity.jp", "www.town-takachiho.jp", "www.city.okayama.jp", "www.city-matsuura.jp", "www.city.sapporo.jp", "www.e-rumoi.jp", "mombetsu.jp", "www.hokkaido-esashi.jp", "www.town-kyogoku.jp", "www.akaigawa.com", "www.nakijin.jp", "www.iejima.org", "www.town-kawasaki.com", "www.akamura.net", "www.city-kirishima.jp", "www.satsuma-net.jp", "www.yoron.jp", "www.city.chiba.jp", "www.city.kumamoto.jp", "www.kumamura.com"]);

/**
 * 計画書がスキャン画像で自動照合 (pdftotext) ができないため、原本の画像と全数値を
 * 目視で照合して一致を確認したもの。値は照合した日付。ここにあるものは
 * 「原本に見つからない数値」のエラーだけを免除する (出典などのエラーは免除しない)。
 */
const VISUALLY_VERIFIED: Record<string, string> = {
  "09205": "2026-12-23",
};

/**
 * 数字は原本どおりでも、そのまま出すと誤解を招くので人の判断で掲載を保留するもの。
 * (理由は表示の仕組みの都合だけを書く)
 */
const MANUAL_HOLD: Record<string, string> = {
  "04606": "被害表の動物名の欄が2行にまたがり、どの動物の値か目標表と対応が取れない",
  "04581": "被害表に農作物以外 (交通事故) の行があり、農作物被害の合計に混ざる",
  "07501": "被害表の1種の額が表の合計を上回り、表どうしが食い違う",
  "07521": "被害面積の合計が内訳の和と大きく違い、合計の印字が誤記の可能性が高い",
  "07547": "合計は農作物だけで、内訳には合計より大きい水産物の行があり、表示が矛盾する",
  "17203": "被害表の年度の見出しが本文・目標表の年度と食い違い、表示する年度が誤りになる",
  "17206": "被害表の年度の見出しが本文・目標表の年度と食い違い、表示する年度が誤りになる",
  "17211": "被害表の年度の見出しが本文・目標表の年度と食い違い、表示する年度が誤りになる",
  "17324": "被害表の年度の見出しが本文・目標表の年度と食い違い、表示する年度が誤りになる",
  "10206": "被害表の品目欄が数値的な被害なしとしながら金額が入り、表の中で食い違う",
  "10384": "軽減目標表で2種の値が入れ替わっているとみられ、表のままでは誤った値になる",
  "10522": "軽減目標表の現状値が被害表と一致せず、表どうしが食い違う",
  "19201": "被害表の結合セルで2種の行の分け方が原文から決まらない",
  "19207": "目標値の一部に単位が無く、単位を補う解釈が要る",
  "19346": "目標表の年度の見出しが計画期間と食い違い、年度の読み替えが要る",
  "19365": "テキスト化で2種の行が崩れ、組み合わせを推定しないと値が決まらない",
  "19430": "捕獲計画の年度の見出しに誤記があり、年度の読み替えが要る",
  "21217": "目標面積の印字に誤記があり、表のままでは誤った値になる",
  "21404": "被害表の1行がどの動物の値か原文の位置から決まらない",
  "22305": "テキスト化で動物と品目の対応が崩れ、割り当てを推定しないと値が決まらない",
  "25203": "テキスト化で行がずれ、どの動物の値か判断を要する箇所がある",
  "25204": "テキスト化で行がずれ、どの動物の値か判断を要する箇所がある",
  "25213": "テキスト化で行がずれ、どの動物の値か判断を要する箇所がある",
  "25214": "テキスト化で行がずれ、どの動物の値か判断を要する箇所がある",
  "25384": "テキスト化で行がずれ、どの動物の値か判断を要する箇所がある",
  "28100": "被害表の結合セルの割り当てと計の値が行の和と合わず、判断を要する",
  "28208": "被害表で2つの品目行が入れ替わっているとみられ、表のままでは誤った値になる",
  "28215": "被害表の行と品目の対応が原文から決まらない",
  "28216": "被害表の動物と行の対応が原文から決まらない",
  "28209": "軽減目標表の現状値が被害表と一致せず、単位も表どうしで異なる",
  "28229": "被害の基準年が目次と本文で食い違い、年度の判断を要する",
  "30304": "被害表の結合セルで行と動物の対応が決まらず、行の和も表の合計と合わない",
  "29385": "金額の見出しは千円だが値に万円が付き、単位が決まらない",
  "29453": "被害表の行が崩れて行をまとめる判断が要り、目標面積の単位も表どうしで違う",
  "29201": "一部の動物の値が基準年の実績でなく翌年度の見込みで、どの行が見込みか原文から決まらない",
  "29208": "一部の動物の値が基準年の実績でなく翌年度の見込みで、どの行が見込みか原文から決まらない",
  "29210": "一部の動物の値が基準年の実績でなく翌年度の見込みで、どの行が見込みか原文から決まらない",
  "29322": "一部の動物の値が基準年の実績でなく翌年度の見込みで、どの行が見込みか原文から決まらない",
  "29402": "一部の動物の値が基準年の実績でなく翌年度の見込みで、どの行が見込みか原文から決まらない",
  "35211": "1つの金額が2品目にまたがり、行をまとめる判断を要する",
  "35341": "テキスト化で品目が上下の行に分かれ、行を組み立てる判断を要する",
  "35343": "軽減目標表の見出しが面積なのに値が金額表記で、単位が決まらない",
  "32201": "被害の値が品目の内訳か動物の合計か原文から決まらない",
  "32343": "同じ数字の面積が被害表と目標表で a と ha に分かれ、単位が決まらない",
  "32203": "被害の基準年が目次と本文で食い違い、年度の判断を要する",
  "33207": "テキスト化で2つの行が1行にまとまり、動物の値が決まらない",
  "33445": "テキスト化で捕獲計画の行がずれ、どの動物の値か判断を要する",
  "33210": "面積の見出しの年度と値が被害表と食い違い、年度の判断を要する",
  "33214": "採用した合計が被害表の動物別の和と大きく違い、表どうしが食い違う",
  "33643": "採用した合計が被害表の和・本文の被害額と合わず、表どうしが食い違う",
  "34462": "品目と数値の対応が崩れ、段落の順で当てる判断を要する",
  "34431": "掲載されている計画が平成23〜25年度と古く、今の被害として示せない",
  "34211": "軽減目標表の1行がテキスト化で崩れ、値が決まらない",
  "38214": "作成年度の表記が期間と合わず、1行の品目も原文から決まらない",
  "38386": "複数行にまたがる欄で動物の区切りが原文から決まらない",
  "38484": "被害表の行と動物の対応が原文から決まらない",
  "37201": "テキスト化で動物名と行がずれ、合計に合わせて対応を決める判断を要する",
  "37202": "テキスト化で動物名と行がずれ、合計に合わせて対応を決める判断を要する",
  "37208": "テキスト化で動物名と行がずれ、合計に合わせて対応を決める判断を要する",
  "37406": "テキスト化で動物名と行がずれ、合計に合わせて対応を決める判断を要する",
  "37324": "掲載文書が議案の形で、確定版かどうか原文から分からない",
  "36201": "被害表の品目と数値の行の対応が崩れている可能性がある",
  "36203": "軽減目標表で指標名と単位が入れ違い、表のままでは誤った値になる",
  "36342": "被害の基準年の表記が誤記とみられ、表どうしの値も食い違う",
  "36401": "被害表の基準年が空欄で、捕獲計画の年度も計画期間と合わない",
  "39201": "掲載の計画はスキャン画像で、次期計画は案の段階のため数値を示せない",
  "39387": "計画書がスキャン画像で数値を照合できない",
  "39303": "目標表の見出しと値の単位が食い違い、単位が決まらない",
  "39401": "金額の表記に小数点とも桁区切りとも読める点があり、値が決まらない",
  "39344": "計画書の表題に案の表記が残り、確定版かどうか原文から分からない",
  "39386": "掲載されている計画が平成30〜32年度と古く、今の被害として示せない",
  "44205": "被害表で1つの値が複数の動物にまたがり、行との対応が原文から決まらない",
  "45421": "本文と被害表で動物と品目の対応が逆になっており、どちらが正しいか原文から決まらない",
  "45431": "目標表の見出しは千円だが値に万円が付き、単位が決まらない",
  "01460": "本文と被害表で金額の桁が合わず、どちらの値か原文から決まらない",
  "01468": "目標表の指標名と値の単位が食い違い、単位が決まらない",
  "01487": "被害表で複数の動物を1行にまとめており、動物ごとの値が決まらない",
  "01512": "2つの動物に同じ品目・同じ値が載り、重複かどうか原文から決まらない",
  "01546": "目標表の単位表記が他の行と異なり、値の単位が決まらない",
  "24211": "小型獣・鳥類の複数行がすべて同じ値で、行ごとの値か原文から決まらない",
  "08443": "目標表の見出しの単位と値の単位が食い違い、単位が決まらない",
  "01219": "被害表で品目と動物の対応がテキスト化で崩れ、原文から決まらない",
  "01347": "被害表と目標表の現状値が全種で食い違い、どちらの値か原文から決まらない",
  "29205": "被害表で同じ動物に実績と見込みの2行が混在し、どちらを示すか決まらない",
  "33202": "被害表のまとめ行がテキスト化で崩れ、金額にも小数点か桁区切りか決まらない表記がある",
  "20425": "被害表で品目と動物の対応をテキスト上の位置から判断しており、原文だけで確定できない",
  "30427": "目標表の小計が動物ごとの値と合わず、どちらが正しいか原文から決まらない",
  "32527": "被害が金額でなく世帯数で示され、他の市町村と同じ形で示せない",
  "41203": "被害表の金額に小数点か桁区切りか決まらない表記があり、値が決まらない",
  "41341": "被害表の金額に小数点か桁区切りか決まらない表記があり、値が決まらない",
  "41345": "被害表の金額に小数点か桁区切りか決まらない表記があり、値が決まらない",
  "41346": "被害表の金額に小数点か桁区切りか決まらない表記があり、値が決まらない",
  "41424": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "41441": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "01634": "被害の小計に農作物以外の被害が含まれ、農作物の被害として示せない",
  "01643": "被害の小計に農作物以外の被害が含まれ、農作物の被害として示せない",
  "01647": "被害表に単位の異なる行が混在し、合計の範囲が原文から決まらない",
  "01645": "合計にどの動物の被害が含まれるか原文から決まらない",
  "01693": "被害表と目標表で単位が食い違い、単位が決まらない",
  "01637": "計画書の表紙に案の表記が残り、確定版かどうか原文から分からない",
  "47214": "被害の単位が戸数や1日あたりの値と混在し、他の市町村と同じ形で示せない",
  "47201": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47210": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47212": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47215": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47348": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47350": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47362": "品目ごとの金額の和が計画の合計と合わず、どちらの値か原文から決まらない",
  "47328": "計画書がスキャン画像で、記載内容を原文テキストと照合できない",
  "11346": "被害表の値がテキスト化で重なり、どの値がどの列か原文から決まらない",
  "11361": "2つの動物に同じ被害額が載り、重複かどうか原文から決まらない",
  "40609": "2つの動物の被害がすべて同じ値で、重複かどうか原文から決まらない",
  "40608": "同じ品目の行が2つあり、一方が別の動物と同じ値で、重複かどうか原文から決まらない",
  "40401": "同じ共同計画で掲載版により値が異なり、合計も各行の和と合わないため値が決まらない",
  "40402": "同じ共同計画で掲載版により値が異なり、合計も各行の和と合わないため値が決まらない",
  "40204": "同じ共同計画で掲載版により値が異なり、合計も各行の和と合わないため値が決まらない",
  "40226": "同じ共同計画で掲載版により値が異なり、合計も各行の和と合わないため値が決まらない",
  "01399": "被害表と目標表の合計が食い違い、どちらの値か原文から決まらない",
  "01433": "目標表と被害表で行と動物の対応がずれ、原文から決まらない",
  "01434": "金額が面積に比べて極端に小さく、単位の見出しと値が合っているか決まらない",
  "01438": "2つの動物に同じ品目・同じ値の行が載り、重複かどうか原文から決まらない",
  "01397": "被害表の動物と行の対応をテキスト上の位置から判断しており、原文だけで確定できない",
  "01361": "掲載されている計画の期間が終わっており、今の被害として示せない",
  "40206": "被害表と目標表で同じ金額の基準年が異なり、どの年度の被害か原文から決まらない",
  "40215": "被害の基準年が平成30年度と古く、今の被害として示せない",
  "46203": "金額に小数点か桁区切りか決まらない表記があり、値が決まらない",
  "46304": "被害表の合計と内訳・目標表・本文の値が食い違い、どちらの値か原文から決まらない",
  "46482": "金額の表記がテキスト化で欠け、値が原文から決まらない",
  "46523": "被害表で品目と動物の対応がテキスト化で崩れ、原文から決まらない",
  "46524": "金額と面積の釣り合わない行があり、値の単位が原文から決まらない",
  "46525": "目標表の合計の単位表記が他と異なり、単位が決まらない",
  "12213": "目標表と本文で同じ動物の扱いが食い違い、値が原文から決まらない",
  "12235": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "12347": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "12422": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "12342": "合計行にどの動物の被害が含まれるか原文から決まらない",
  "12349": "合計行の面積が各動物の値と合わず、どちらの値か原文から決まらない",
  "12443": "面積と金額の釣り合わない行があり、値の単位が原文から決まらない",
  "43204": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43369": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43441": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43447": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43203": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43443": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43507": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43511": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43513": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "43205": "金額に桁の欠けた表記があり、動物ごとの値が原文から決まらない",
  "43501": "本文と表で合計が食い違い、どちらの値か原文から決まらない",
  "14212": "被害表で動物と品目の対応が原文だけで確定できない",
  "14362": "品目行と小計で同じ動物の面積が食い違い、どちらの値か原文から決まらない",
  "14364": "被害の合計に単位の記載がなく、値の単位が決まらない",
  "14382": "現状値と目標の根拠が食い違い、どの年度の被害か原文から決まらない",
  "43348": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "12206": "被害表と目標表で同じ動物の値が食い違い、どちらの値か原文から決まらない",
  "40381": "表の見出しと値の種類が食い違い、値の単位が原文から決まらない",
  "20361": "被害表の金額の単位の見出しが円で、千円として読むには解釈が要る",
  "20362": "被害表の動物名の欄が結合され、品目がどの動物の値か原文から決まらない",
};

/** PDF テキストを数字照合用に正規化 (全角→半角, カンマ・空白除去は数字の中だけ)。 */
function normalizeText(t: string): string {
  return t
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[，,]/g, "")
    .replace(/．/g, ".")
    // pdftotext が小数点の前に空白を入れることがある (「252 .3a」)
    .replace(/([0-9])\s+\.([0-9])/g, "$1.$2")
    // 「1億 547万円」は千円単位の 105470 としても照合できるよう、後ろに書き足す
    .replace(/([0-9]+)\s*億\s*([0-9]+)\s*万/g, (m, oku, man) => `${m} ${Number(oku) * 100000 + Number(man) * 10} `);
}

function numberAppears(text: string, n: number): boolean {
  const s = String(n);
  // 前後が数字・小数点でない位置に現れるか (12 が 123 の一部として当たらないように)。
  // 原本は「28.0」「7.060」のように末尾に 0 を付けることがあるので、それも同じ値とみなす。
  const tail = s.includes(".") ? "0*" : "(?:\\.0+)?";
  const re = new RegExp(`(^|[^0-9.])${s.replace(".", "\\.")}${tail}(?![0-9]|\\.[0-9])`);
  if (re.test(text)) return true;
  // 小数を含む原本 (例 3.86ha → 386a 換算) は呼び出し側で別候補を渡す
  return false;
}

type Issue = { level: "error" | "warn"; msg: string };

function check(plan: DamagePlan, text: string | null): Issue[] {
  const out: Issue[] = [];
  if (plan.status === "not_found") return out;

  if (!plan.sourceUrl) out.push({ level: "error", msg: "sourceUrl がない" });
  else {
    try {
      const host = new URL(plan.sourceUrl).hostname;
      if (!OFFICIAL_HOST.test(host) && !OFFICIAL_HOST_EXTRA.has(host))
        out.push({ level: "error", msg: `sourceUrl が官公庁ドメインでない: ${host}` });
    } catch {
      out.push({ level: "error", msg: "sourceUrl が URL として読めない" });
    }
  }

  if (!text) {
    out.push({ level: "error", msg: "原本テキストがなく数値を照合できない" });
    return out;
  }
  const norm = normalizeText(text);
  // pdftotext が字間に空白を入れる PDF がある (「1 , 0 0 0羽」)。1 桁ずつ空白で
  // 区切られた並びだけを詰めた版を、見つからなかった時の照合に使う。
  const normTight = normalizeText(
    text.replace(/(?<![0-9])([0-9])(?:[ \t]*[,，]?[ \t]+[0-9](?![0-9]))+/g, (m) => m.replace(/[\s,，]/g, "")),
  );
  const converted = /換算|ha ?(→|から|を) ?a|円 ?(→|から|を) ?千円|に直/.test(plan.extractNotes ?? "");

  const nums: { label: string; v: number; kind: "amount" | "area" | "other" }[] = [];
  const d = plan.damage;
  if (d) {
    for (const r of d.rows) {
      if (r.amountK != null) nums.push({ label: `被害額 ${r.species}`, v: r.amountK, kind: "amount" });
      if (r.areaA != null) nums.push({ label: `被害面積 ${r.species}`, v: r.areaA, kind: "area" });
      if (r.page == null && d.page == null) out.push({ level: "warn", msg: `page なし: ${r.species}` });
    }
    if (d.totalAmountK != null) nums.push({ label: "被害額 合計", v: d.totalAmountK, kind: "amount" });
    if (d.totalAreaA != null) nums.push({ label: "被害面積 合計", v: d.totalAreaA, kind: "area" });

    // 合計の整合
    const amounts = d.rows.map((r) => r.amountK).filter((v): v is number => v != null);
    if (d.totalAmountK != null && amounts.length > 0) {
      const sum = amounts.reduce((a, b) => a + b, 0);
      if (Math.abs(sum - d.totalAmountK) > amounts.length)
        out.push({ level: "warn", msg: `動物別の和 ${sum} と合計 ${d.totalAmountK} が合わない` });
      // 1 種だけで合計を上回る (合計が農作物だけで、内訳に水産物が入っている等) と
      // 「合計○円で、多いのは△△」がページの中で矛盾するので載せない。
      const max = Math.max(...amounts);
      if (max > d.totalAmountK + 1)
        out.push({ level: "error", msg: `1 種の被害額 ${max} が合計 ${d.totalAmountK} を上回る (表示が矛盾する)` });
    }
  }
  for (const t of plan.trend) {
    for (const p of t.points) {
      if (p.amountK != null) nums.push({ label: `推移 ${t.species} ${p.year} 金額`, v: p.amountK, kind: "amount" });
      if (p.areaA != null) nums.push({ label: `推移 ${t.species} ${p.year} 面積`, v: p.areaA, kind: "area" });
    }
    if (t.page == null) out.push({ level: "warn", msg: `page なし: 推移 ${t.species}` });
  }
  for (const t of plan.targets) {
    if (t.current != null) nums.push({ label: `目標 ${t.scope}${t.indicator} 現状`, v: t.current, kind: t.unit === "a" ? "area" : t.unit === "千円" ? "amount" : "other" });
    if (t.target != null) nums.push({ label: `目標 ${t.scope}${t.indicator} 目標`, v: t.target, kind: t.unit === "a" ? "area" : t.unit === "千円" ? "amount" : "other" });
    if (t.page == null) out.push({ level: "warn", msg: `page なし: 目標 ${t.scope}${t.indicator}` });
  }
  for (const c of plan.capturePlan) {
    for (const p of c.points) {
      if (p.heads != null) nums.push({ label: `捕獲計画 ${c.species} ${p.year}`, v: p.heads, kind: "other" });
    }
  }

  for (const n of nums) {
    // 0 は「被害なし」「－」などの書き方があり、数字として照合できない
    if (n.v === 0) continue;
    if (numberAppears(norm, n.v) || numberAppears(normTight, n.v)) continue;
    // 換算を申告している場合は換算前の候補でも照合する
    if (converted) {
      const cands =
        n.kind === "area"
          ? [n.v / 100, n.v / 10] // ha, 10a 単位
          : n.kind === "amount"
            ? [n.v * 1000, n.v / 10] // 円, 万円
            : [];
      if (cands.some((c) => numberAppears(norm, Number(c.toFixed(4)))))
        continue;
    }
    out.push({ level: "error", msg: `原本に見つからない数値: ${n.label} = ${n.v}` });
  }

  // 推移の最新値と現状の整合 (同じ年度を指しているはずのもの)
  if (d?.year) {
    const yr = d.year.match(/[0-9０-９]+/)?.[0];
    for (const t of plan.trend) {
      const row = t.species === "全体" ? d.totalAmountK : speciesAmount(d.rows, t.species);
      const pt = t.points.find((p) => yr && normalizeText(p.year).includes(normalizeText(yr)));
      if (row != null && pt?.amountK != null && row !== pt.amountK)
        out.push({ level: "warn", msg: `推移 ${t.species} ${pt.year} ${pt.amountK} と現状 ${row} が違う` });
    }
  }
  // 軽減目標の現状値と被害の現状表の食い違い (同じ年度・同じ動物)
  if (d?.year) {
    for (const t of plan.targets) {
      if (t.indicator !== "被害金額" || t.current == null) continue;
      if (t.currentYear && normalizeText(t.currentYear) !== normalizeText(d.year)) continue;
      const row = t.scope === "全体" ? d.totalAmountK : speciesAmount(d.rows, t.scope);
      if (row != null && row !== t.current)
        out.push({ level: "warn", msg: `目標表の現状 ${t.scope} ${t.current} と被害の現状 ${row} が違う` });
    }
  }
  return out;
}

/** 同じ動物の行 (作物別に複数行あることがある) の被害額の和。行が無ければ null。 */
function speciesAmount(rows: DamagePlan["damage"] extends infer D ? D extends { rows: infer R } ? R : never : never, species: string): number | null {
  const hit = rows.filter((r) => r.species === species && r.amountK != null);
  if (hit.length === 0) return null;
  return hit.reduce((a, r) => a + (r.amountK ?? 0), 0);
}

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const files = readdirSync(JSON_DIR).filter((f) => f.endsWith(".json") && f.startsWith(PREF));
const results: DamagePlan[] = [];
let errorCount = 0;
for (const f of files.sort()) {
  const plan = JSON.parse(readFileSync(join(JSON_DIR, f), "utf8")) as DamagePlan;
  const txtPath = join(TXT_DIR!, `${plan.cityCode}.txt`);
  const text = existsSync(txtPath) ? readFileSync(txtPath, "utf8") : null;
  const issues = check(plan, text);
  const errs = issues.filter(
    (i) =>
      i.level === "error" &&
      !(VISUALLY_VERIFIED[plan.cityCode] && /^原本に見つからない数値|テキスト/.test(i.msg)),
  );
  errorCount += errs.length;
  const mark = plan.status === "not_found" ? "－" : errs.length ? "NG" : "OK";
  console.log(`${mark} ${plan.cityCode} ${plan.muni} (${plan.status})`);
  for (const i of issues) console.log(`    ${i.level === "error" ? "✗" : "△"} ${i.msg}`);
  // 既存の verified (人の確認済み) は引き継ぎ、エラーがあれば外す。
  // 計画書の中で表どうしの数字が食い違うものは、画面に注記を出す。
  const hasDiscrepancy = issues.some((i) => i.level === "warn" && /が違う|合わない/.test(i.msg));
  results.push({
    ...plan,
    hasDiscrepancy,
    verified: plan.status !== "not_found" && errs.length === 0 && !MANUAL_HOLD[plan.cityCode],
    checkedAt: errs.length === 0 ? (plan.checkedAt ?? today) : undefined,
  });
}
console.log(`\n${files.length} 件 / エラー ${errorCount} 件`);

if (WRITE) {
  const out = join(process.cwd(), "src", "data", "damage-plans", `${PREF}.json`);
  writeFileSync(out, JSON.stringify(results, null, 2) + "\n");
  console.log(`書き出し: ${out} (verified ${results.filter((r) => r.verified).length} 件)`);
}
