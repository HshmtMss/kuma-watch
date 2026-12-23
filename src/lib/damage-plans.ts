/**
 * 市町村の「鳥獣被害防止計画」(鳥獣被害防止特措法・別記様式第1号) を構造化したデータ。
 *
 * ねらい: 市町村ページで、その自治体自身が公表している被害の現状・目標を
 * 原本どおりに 1 枚に整理して見せる。自治体の担当者にとっては「うちのことが
 * まとまっている」入口になり、詳しい分析の相談につながる。
 *
 * データの不変条件:
 *   - 数値は計画書の表から原文どおり。合算・按分・推測はしない (無い値は null)。
 *   - 金額は千円、面積は a (アール) に統一。換算した場合は extractNotes に記録。
 *   - すべての数値に PDF のページ番号を持たせ、出典リンクを必ず表示する。
 *   - scripts/check-damage-plans.ts の自動チェックと人の確認を通ったものだけ
 *     verified: true にし、画面には verified のものだけを出す。
 *
 * データは src/data/damage-plans/<都道府県コード>.json に都道府県ごとに置く。
 */
import aomori from "@/data/damage-plans/02.json";
import iwate from "@/data/damage-plans/03.json";
import miyagi from "@/data/damage-plans/04.json";
import akita from "@/data/damage-plans/05.json";
import yamagata from "@/data/damage-plans/06.json";
import fukushima from "@/data/damage-plans/07.json";
import tochigi from "@/data/damage-plans/09.json";
import gunma from "@/data/damage-plans/10.json";
import niigata from "@/data/damage-plans/15.json";
import toyama from "@/data/damage-plans/16.json";
import ishikawa from "@/data/damage-plans/17.json";
import fukui from "@/data/damage-plans/18.json";
import yamanashi from "@/data/damage-plans/19.json";
import nagano from "@/data/damage-plans/20.json";
import gifu from "@/data/damage-plans/21.json";
import shizuoka from "@/data/damage-plans/22.json";
import shiga from "@/data/damage-plans/25.json";
import kyoto from "@/data/damage-plans/26.json";
import hyogo from "@/data/damage-plans/28.json";
import nara from "@/data/damage-plans/29.json";
import wakayama from "@/data/damage-plans/30.json";
import shimane from "@/data/damage-plans/32.json";
import okayama from "@/data/damage-plans/33.json";
import hiroshima from "@/data/damage-plans/34.json";
import yamaguchi from "@/data/damage-plans/35.json";
import tokushima from "@/data/damage-plans/36.json";
import kagawa from "@/data/damage-plans/37.json";
import ehime from "@/data/damage-plans/38.json";
import kochi from "@/data/damage-plans/39.json";
import kumamoto from "@/data/damage-plans/43.json";
import oita from "@/data/damage-plans/44.json";
import miyazaki from "@/data/damage-plans/45.json";
import aichi from "@/data/damage-plans/23.json";
import mie from "@/data/damage-plans/24.json";
import fukuoka from "@/data/damage-plans/40.json";
import saga from "@/data/damage-plans/41.json";
import nagasaki from "@/data/damage-plans/42.json";
import kagoshima from "@/data/damage-plans/46.json";
import hokkaido from "@/data/damage-plans/01.json";
import ibaraki from "@/data/damage-plans/08.json";
import saitama from "@/data/damage-plans/11.json";
import chiba from "@/data/damage-plans/12.json";
import tokyo from "@/data/damage-plans/13.json";
import kanagawa from "@/data/damage-plans/14.json";
import okinawa from "@/data/damage-plans/47.json";
import tottori from "@/data/damage-plans/31.json";
import { DISTRIBUTION_ROWS } from "@/data/damage-plans/distribution";
import DISTRIBUTION_SOURCES from "@/data/damage-plans/distribution/sources.json";
import { JAPAN_MUNICIPALITIES } from "@/data/japan-municipalities";
import { PREF_CODE_TO_NAME } from "@/lib/prefectures";

export type DamageRow = {
  species: string;
  crops: string | null;
  areaA: number | null;
  amountK: number | null;
  page: number | null;
};

export type TrendSeries = {
  species: string;
  points: { year: string; amountK: number | null; areaA: number | null }[];
  page: number | null;
};

export type PlanTarget = {
  scope: string;
  indicator: string;
  current: number | null;
  currentYear: string | null;
  target: number | null;
  targetYear: string | null;
  unit: string;
  page: number | null;
};

export type DamagePlan = {
  cityCode: string;
  muni: string;
  status: "single" | "joint" | "not_found";
  jointWith?: string[];
  planTitle: string | null;
  sourceUrl: string | null;
  sourcePage?: string | null;
  createdFY: string | null;
  period: string | null;
  targetSpecies: string[];
  damage: {
    year: string | null;
    rows: DamageRow[];
    totalAmountK: number | null;
    totalAreaA: number | null;
    page: number | null;
  } | null;
  trend: TrendSeries[];
  targets: PlanTarget[];
  capturePlan: {
    species: string;
    points: { year: string; heads: number | null }[];
    page: number | null;
  }[];
  trendNotes: { species: string; note: string; page: number | null }[];
  issues: { note: string; page: number | null }[];
  extractNotes?: string;
  /** 計画書の中で表どうしの数字が食い違う (原本の転記ずれ)。画面に注記を出す。 */
  hasDiscrepancy?: boolean;
  /** 自動チェックと人の確認を通ったか。false/未設定のものは表示しない。 */
  verified?: boolean;
  /** 原本と照合した日 (YYYY-MM-DD)。 */
  checkedAt?: string;
};

// 都道府県を足すときは、ここに import を 1 行足す。
const ALL: DamagePlan[] = [
  ...(aomori as DamagePlan[]),
  ...(iwate as DamagePlan[]),
  ...(miyagi as DamagePlan[]),
  ...(akita as DamagePlan[]),
  ...(yamagata as DamagePlan[]),
  ...(fukushima as DamagePlan[]),
  ...(tochigi as DamagePlan[]),
  ...(gunma as DamagePlan[]),
  ...(niigata as DamagePlan[]),
  ...(toyama as DamagePlan[]),
  ...(ishikawa as DamagePlan[]),
  ...(fukui as DamagePlan[]),
  ...(yamanashi as DamagePlan[]),
  ...(nagano as DamagePlan[]),
  ...(gifu as DamagePlan[]),
  ...(shizuoka as DamagePlan[]),
  ...(shiga as DamagePlan[]),
  ...(kyoto as DamagePlan[]),
  ...(hyogo as DamagePlan[]),
  ...(nara as DamagePlan[]),
  ...(wakayama as DamagePlan[]),
  ...(shimane as DamagePlan[]),
  ...(okayama as DamagePlan[]),
  ...(hiroshima as DamagePlan[]),
  ...(yamaguchi as DamagePlan[]),
  ...(tokushima as DamagePlan[]),
  ...(kagawa as DamagePlan[]),
  ...(ehime as DamagePlan[]),
  ...(kochi as DamagePlan[]),
  ...(kumamoto as DamagePlan[]),
  ...(oita as DamagePlan[]),
  ...(miyazaki as DamagePlan[]),
  ...(aichi as DamagePlan[]),
  ...(mie as DamagePlan[]),
  ...(fukuoka as DamagePlan[]),
  ...(saga as DamagePlan[]),
  ...(nagasaki as DamagePlan[]),
  ...(kagoshima as DamagePlan[]),
  ...(hokkaido as DamagePlan[]),
  ...(ibaraki as DamagePlan[]),
  ...(saitama as DamagePlan[]),
  ...(chiba as DamagePlan[]),
  ...(tokyo as DamagePlan[]),
  ...(kanagawa as DamagePlan[]),
  ...(okinawa as DamagePlan[]),
  ...(tottori as DamagePlan[]),
];

const BY_CODE = new Map(ALL.map((p) => [p.cityCode, p]));

/** 表示してよい (verified な) 計画だけを返す。 */
export function getDamagePlan(cityCode: string | undefined): DamagePlan | null {
  if (!cityCode) return null;
  const p = BY_CODE.get(cityCode);
  return p && isDisplayable(p) ? p : null;
}

/**
 * 載せてよい計画か。原本照合済みであることに加え、県全域のような大きな共同計画で
 * 数字が全体の合計しかないもの (例: 30 市町村の広域計画) は、その町村の実情と
 * かけ離れるので出さない。町村ごとの内訳がある共同計画は出す。
 */
function isDisplayable(p: DamagePlan): boolean {
  if (!p.verified || p.status === "not_found" || !p.sourceUrl) return false;
  if (otherMembers(p).length + 1 > 10 && isAreaWideJoint(p)) return false;
  return true;
}

export function allDamagePlans(): DamagePlan[] {
  return ALL;
}

/**
 * 千円 → 「◯万円」表記。100 万円以上は万円単位に丸め、丸めた時は「約」を付ける。
 * 1 万円未満は千円のまま出す (丸めで 0 にしない)。
 */
export function formatAmountK(k: number): string {
  if (k < 10) return `${k.toLocaleString()}千円`;
  const man = k / 10;
  if (man >= 100) {
    const r = Math.round(man);
    return `${r === man ? "" : "約"}${r.toLocaleString()}万円`;
  }
  return `${man.toLocaleString(undefined, { maximumFractionDigits: 1 })}万円`;
}

/** a (アール) → 表示。100a 以上は ha で出す。 */
export function formatAreaA(a: number): string {
  if (a >= 100) {
    return `${(a / 100).toLocaleString(undefined, { maximumFractionDigits: 1 })}ha`;
  }
  return `${a.toLocaleString()}a`;
}

// ─── 生息域の広がり (環境省 自然環境保全基礎調査、約 5km 区画) ───
// 調査回ごとに区画の大きさ・調べ方が違うので、約 5km 区画どうしだけを持つ。

export type Distribution = {
  cityCode: string;
  totalCells5km: number;
  bySpecies: Record<string, { year: string; presentCells5km: number }[]>;
  sources: { title: string; url: string }[];
  maps: Record<string, string>;
};

// 地図画像を用意してある市町村 (public/damage-plans/maps/)。
const DISTRIBUTION_MAPS: Record<string, Record<string, string>> = {
  "31201": {
    ニホンジカ: "/damage-plans/maps/31201-deer.png",
    ツキノワグマ: "/damage-plans/maps/31201-bear.png",
  },
};

const DISTRIBUTIONS = new Map<string, Distribution>(
  DISTRIBUTION_ROWS.map((d) => [
    d.cityCode,
    {
      ...d,
      sources: DISTRIBUTION_SOURCES as { title: string; url: string }[],
      maps: DISTRIBUTION_MAPS[d.cityCode] ?? {},
    },
  ]),
);

export function getDistribution(cityCode: string | undefined): Distribution | null {
  return (cityCode && DISTRIBUTIONS.get(cityCode)) || null;
}

/** 動物ごとの被害額 (同じ動物の行は合算)。多い順。 */
export function speciesTotals(plan: DamagePlan): { species: string; amountK: number }[] {
  const m = new Map<string, number>();
  for (const r of plan.damage?.rows ?? []) {
    if (r.amountK == null || r.amountK <= 0) continue;
    m.set(r.species, (m.get(r.species) ?? 0) + r.amountK);
  }
  return [...m.entries()]
    .map(([species, amountK]) => ({ species, amountK }))
    .sort((a, b) => b.amountK - a.amountK);
}

/**
 * 「多いのは〇〇」と言える動物だけの被害額 (多い順)。
 * 「複合」「不明」「合算」「その他」は動物の名前ではなく、シカ・イノシシ・サル・クマのうち
 * 2 種以上を 1 行にまとめた行もどの動物が多いのか分からないので外す。
 * 詳しい表 (動物ごとの被害額) には原本どおり全行を出す。
 */
export function namedSpeciesTotals(plan: DamagePlan): { species: string; amountK: number }[] {
  const big = [/シカ|ジカ/, /イノシシ/, /サル|ザル/, /クマ|グマ/];
  return speciesTotals(plan).filter((t) => {
    const n = t.species.normalize("NFKC");
    if (/複合|不明|区別|合算|その他/.test(n)) return false;
    return big.filter((re) => re.test(n)).length < 2;
  });
}

/** 「ツキノワグマ」は濁音、「アナグマ」はクマではない。 */
export function isBearSpecies(s: string): boolean {
  return /クマ|グマ|熊/.test(s) && !/アナグマ/.test(s);
}

/** 公開している見本レポート (問い合わせの参考に見せる)。 */
export const SAMPLE_REPORT = {
  href: "/reports/sample-31201.html",
  muni: "鳥取市",
};

/** 同じ都道府県で、中心から maxKm 以内の市町村の計画 (近い順。順位ではない)。 */
export function neighborPlans(
  cityCode: string,
  maxKm = 35,
): { plan: DamagePlan; km: number }[] {
  const self = JAPAN_MUNICIPALITIES.find((m) => m.cityCode === cityCode);
  if (!self) return [];
  const out: { plan: DamagePlan; km: number }[] = [];
  for (const p of ALL) {
    if (!p.verified || p.status === "not_found" || p.cityCode === cityCode) continue;
    const m = JAPAN_MUNICIPALITIES.find((x) => x.cityCode === p.cityCode);
    if (!m || m.prefName !== self.prefName) continue;
    const km = haversineKm(self, m);
    if (km <= maxKm) out.push({ plan: p, km });
  }
  return out.sort((a, b) => a.km - b.km);
}

function haversineKm(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const x =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** 計画がある (表示してよい) 市町村のマスター項目。自治体向けページの静的生成に使う。 */
export function verifiedPlanMunis(): { pref: string; muni: string; cityCode: string }[] {
  return ALL.filter(isDisplayable).flatMap((p) => {
    const m = JAPAN_MUNICIPALITIES.find((x) => x.cityCode === p.cityCode);
    if (m) return [{ pref: m.prefName, muni: m.cityName, cityCode: m.cityCode }];
    // 政令市の市全体の計画 (例: 仙台市 04100)。マスターは区単位なので、
    // 市のページ (/place/宮城県/仙台市) に名前で結び付ける。
    const pref = PREF_CODE_TO_NAME[p.cityCode.slice(0, 2)];
    return pref ? [{ pref, muni: p.muni, cityCode: p.cityCode }] : [];
  });
}

/** 自治体向けの市町村ページ (計画の要点・生息域・近隣の計画) の URL。 */
export function govWildlifeHref(pref: string, muni: string): string {
  return `/for-gov/wildlife/${encodeURIComponent(pref)}/${encodeURIComponent(muni)}`;
}

/** 県名・市町村名 (ページの URL 上の表記) から、表示してよい計画を引く。 */
export function getDamagePlanByName(pref: string, muni: string): DamagePlan | null {
  const hit = verifiedPlanMunis().find((m) => m.pref === pref && m.muni === muni);
  return hit ? getDamagePlan(hit.cityCode) : null;
}

/**
 * 共同計画で、被害の数字が「地域全体」の値しかない (構成市町村ごとの内訳がない) か。
 * 例: 下北半島の計画は 5 市町村とも同じ表。日野郡の計画は町ごとの値があるので該当しない。
 * 該当する時は「〇〇町の被害」と読めないように、地域全体の値だと明記する。
 */
export function isAreaWideJoint(plan: DamagePlan): boolean {
  if (plan.status !== "joint" || !plan.sourceUrl) return false;
  // 同じ共同計画でも、構成市町村がそれぞれ自分のサイトに別ファイルで載せていることがある
  // (例: 嶺南6市町)。ファイルではなく、被害の表の中身が同じかで判断する。
  const rowKey = (p: DamagePlan) =>
    JSON.stringify((p.damage?.rows ?? []).map((r) => [r.species, r.amountK, r.areaA]));
  if ((plan.damage?.rows ?? []).length === 0) return false;
  const key = rowKey(plan);
  return ALL.some((p) => p.cityCode !== plan.cityCode && p.status === "joint" && rowKey(p) === key);
}

/** 共同計画の相手 (自分自身と重複は除く。原本の並びに自分が入っていることがある)。 */
export function otherMembers(plan: DamagePlan): string[] {
  return [...new Set(plan.jointWith ?? [])].filter((m) => m !== plan.muni);
}

/** 地域全体の値の時に添える言い方 (例: 「むつ市・大間町など 5 市町村の共同計画全体」)。 */
export function areaWideLabel(plan: DamagePlan): string {
  const members = [plan.muni, ...otherMembers(plan)];
  if (members.length <= 2) return `${members.join("・")}の共同計画全体`;
  return `${members.slice(0, 2).join("・")}など ${members.length} 市町村の共同計画全体`;
}

/**
 * 計画期間が終わっているか (公開されている最新版が古い自治体がある)。
 * 期間の末尾の「令和N年度」を、今日の年度 (4 月始まり) と比べる。読めなければ false。
 */
export function isPlanExpired(plan: DamagePlan, todayJst: string): boolean {
  const toHalf = (s: string) =>
    s.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  const years = [...toHalf(plan.period ?? "").matchAll(/令和\s*([0-9]+)/g)].map((m) => Number(m[1]));
  // 「令和8年度～10年度」のように後ろの元号が省略される書き方もある
  const tail = toHalf(plan.period ?? "").match(/[～~〜\-－]\s*(?:令和)?\s*([0-9]+)\s*年/);
  const end = tail ? Number(tail[1]) : years.at(-1);
  if (!end) return false;
  const [y, m] = todayJst.split("-").map(Number);
  const fiscalReiwa = (m >= 4 ? y : y - 1) - 2018;
  return end < fiscalReiwa;
}

/**
 * 被害の表に水産物 (カワウによる魚の食害など) が入っているか。
 * 入っている計画で「農作物の被害」と書くと、カワウが作物を荒らしたように読めるので、
 * その時だけ「農林水産物」と呼ぶ。
 */
export function damageLabel(plan: DamagePlan): "農作物" | "農林産物" | "農林水産物" {
  const rows = plan.damage?.rows ?? [];
  const fish = rows.some(
    (r) =>
      /カワウ/.test(r.species) ||
      /水産|魚|アユ|あゆ|鮎|ヤマメ|イワナ|マス|養殖|内水面/.test(r.crops ?? ""),
  );
  if (fish) return "農林水産物";
  const forest = rows.some((r) =>
    /林業|林産|森林|造林|植林|樹木|幼齢木|スギ|杉|ヒノキ|カラマツ|立木/.test(`${r.species} ${r.crops ?? ""}`),
  );
  return forest ? "農林産物" : "農作物";
}
