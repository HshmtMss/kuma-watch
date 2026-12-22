import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, References } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-anesthesia")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://kuma-watch.jp/articles/${meta.slug}` },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `https://kuma-watch.jp/articles/${meta.slug}`,
    type: "article",
    publishedTime: meta.publishedAt,
    modifiedTime: meta.updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function Page() {
  return (
    <ArticleShell meta={meta}>
      <KeyPoints
        label="この記事のポイント"
        items={[
          <>
            クマへの投与が想定される主な薬剤は<strong>ケタミン・チレタミン/ゾラゼパム・メデトミジン・キシラジン</strong>の 4 つ。量や組み合わせは<strong>経験のある専門家が個体や状況に応じて決める</strong>（本記事では扱わない）。
          </>,
          <>
            薬剤ごとに<strong>購入・所持の手続きが違う</strong>（ケタミンは麻薬研究者免許が必要など）。
          </>,
          <>
            効いて動かなくなるまで<strong>最短でも 10〜15 分</strong>。撃たれて興奮したクマへの備えが欠かせない。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-anesthesia", title: "麻酔が使われる場面" },
          { id: "drugs", title: "使われる主な薬剤と手続き" },
          { id: "delivery", title: "麻酔銃と吹き矢" },
          { id: "cautions", title: "現場で気をつける点" },
          { id: "antagonists", title: "拮抗薬と覚醒" },
          { id: "examples", title: "自治体の体制の例" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-anesthesia">麻酔が使われる場面</h2>
      <ul>
        <li>
          <strong>錯誤捕獲の放獣</strong>: シカ・イノシシ用のわなにクマがかかったとき、安全に放すため
        </li>
        <li>
          <strong>市街地での捕獲</strong>: 銃弾の跳弾・貫通のおそれがあり装薬銃が使いにくい場所で
        </li>
        <li>
          <strong>研究調査</strong>: GPS 首輪の装着、採血、計測など
        </li>
        <li>
          <strong>飼育施設</strong>: 健康診断や治療
        </li>
      </ul>
      <p>
        環境省の資料は、麻酔銃・吹き矢の利点として、ほかの銃器より有効射程が短く、
        到達範囲の安全確保がしやすいこと、跳弾・貫通のリスクが低いことを挙げています。
        一方で、捕獲者がクマに近づく必要があること、命中しても薬が全量入るとは限らないこと、
        興奮している個体や脂肪の多い個体では十分に効かないことがある点を注意点としています。
      </p>

      <h2 id="drugs">使われる主な薬剤と手続き</h2>
      <p>
        環境省の資料は、クマへの投与が想定される主な 4 つの薬剤を次のように整理しています。
      </p>
      <h3>塩酸ケタミン（麻酔薬）</h3>
      <ul>
        <li>麻薬に指定されており、都道府県知事による<strong>麻薬研究者免許</strong>（麻薬研究施設の登録）が必要</li>
        <li>鍵をかけた堅固な設備での保管、麻薬帳簿への記録が必要</li>
        <li>麻薬研究者でない人は、麻薬研究者の指示のもと補助者として投与する</li>
        <li>外れた分も含めて使用したものとして記録する。回収できず所在不明になった場合は届け出が必要になることがある</li>
      </ul>
      <h3>塩酸チレタミン・塩酸ゾラゼパム混合物（麻酔薬）</h3>
      <ul>
        <li><strong>国内未承認</strong>で、海外からの輸入が必要（農林水産省・厚生労働省への手続き）</li>
        <li>チレタミンは指定薬物で、クマへの使用は「学術研究又は試験検査の用途」に限られる</li>
      </ul>
      <h3>塩酸メデトミジン・塩酸キシラジン（鎮静薬）</h3>
      <ul>
        <li>麻酔薬との相乗効果を目的に併用されることがある</li>
        <li>要指示医薬品で、正当な理由なく獣医師の処方箋または指示なしには購入できない</li>
      </ul>
      <p>
        なお、クマは獣医師法の診療対象動物にあたらないため、
        <strong>クマへの薬剤投与そのものには獣医師の資格は必要ない</strong>とされています
        （一部の薬の購入には獣医師の関与が必要）。環境省の資料は「獣医師しか麻酔投与できない」
        というのは誤解だとしています。ただし、薬の量や組み合わせを誤ればクマも人も危険にさらすため、
        経験と知識のある人が担当する体制が前提です。
      </p>
      <p>
        また、劇薬を使う吹き矢による捕獲は鳥獣保護管理法の「危険猟法」にあたり、許可が必要です。
        麻酔銃では、1 発あたりの量が規定値以下なら危険猟法にあたりません。
        チレタミン・ゾラゼパム混合物は、麻酔銃でも吹き矢でも危険猟法にあたらないとされています。
      </p>

      <h2 id="delivery">麻酔銃と吹き矢</h2>
      <ul>
        <li>
          <strong>麻酔銃</strong>: 銃刀法に基づく都道府県公安委員会の所持許可が必要。
          所持に銃猟の経験は不要。住居集合地域等で使う場合は、捕獲許可に加えて鳥獣保護管理法第 38 条の 2 の許可が必要
          （緊急銃猟として行う場合を除く）
        </li>
        <li>
          <strong>吹き矢</strong>: 銃刀法の所持許可は不要で、銃器ではないため鳥獣保護管理法の銃猟の制限も受けない。
          射程は麻酔銃よりさらに短い
        </li>
      </ul>
      <p>
        環境省の資料に載っている自治体の例では、射手とクマとの距離は、
        麻酔銃で 5〜30 m 程度、吹き矢で 1〜5 m 程度でした（自治体や状況により異なる）。
        狙う部位は、腿や肩など筋肉の多い部分です。腹部は避けます。
      </p>

      <h2 id="cautions">現場で気をつける点</h2>
      <ul>
        <li>
          <strong>効くまで時間がかかる</strong>: 不動化するまで最短でも 10〜15 分。その間の住民の安全確保が必要
        </li>
        <li>
          <strong>撃たれたクマが興奮する</strong>: 作業者が反撃を受けたり、クマが逃げ出して周囲に危害を加えたりするおそれがある。
          必要最小限の人数で対応し、ほかの人は近づけない
        </li>
        <li>
          <strong>効かないことがある</strong>: 追加で投与できるよう、あらかじめ準備しておく
        </li>
        <li>
          <strong>射手を守る</strong>: 盾とクマスプレーを持った護衛をつける、すぐ逃げ込める車を近くに置くなどの例がある
        </li>
        <li>
          <strong>効いたかの確認</strong>: 動きが緩慢になり、伏せたり横になったりして頭が下がる。
          棒でつついて反応がないことを確かめてから近づく
        </li>
      </ul>
      <p>
        麻酔中は呼吸や体温などを見守ります。寒い時期の体温低下、暑い時期や興奮後の体温上昇には注意が必要です。
      </p>

      <h2 id="antagonists">拮抗薬と覚醒</h2>
      <p>
        処置が終わったら、必要に応じて拮抗薬（薬の作用を打ち消す薬）を使って覚醒を早めます。
      </p>
      <ul>
        <li>
          <strong>アチパメゾール・ヨヒンビン</strong>: メデトミジンやキシラジン（α2 作動薬）の作用を打ち消す
        </li>
        <li>
          <strong>ケタミン・チレタミン</strong>: 作用を打ち消す拮抗薬はない
        </li>
      </ul>
      <p>
        覚醒し始めたクマは再び動き出すため、人は安全な距離まで離れてから見守ります。
      </p>

      <h2 id="examples">自治体の体制の例</h2>
      <p>
        環境省の資料では、次のような体制の例が紹介されています（いずれも資料作成時点）。
      </p>
      <ul>
        <li>
          <strong>秋田県</strong>: 県の専門職員（獣医師・鳥獣管理職）が麻薬研究者となり、ケタミンとメデトミジンを混合して使用。
          市町村の依頼を受けて県が麻酔で捕獲する体制
        </li>
        <li>
          <strong>島根県</strong>: 錯誤捕獲の放獣のため、輸入したチレタミン・ゾラゼパム混合物を使用。
          ケタミンは使わないため麻薬研究者の登録はしていない
        </li>
        <li>
          <strong>長野県</strong>: 大学研究者などの外部専門家に依頼。錯誤捕獲などでは麻酔銃、夜間など発砲規制がある場合は吹き矢を使い分ける
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "麻酔薬は誰でも購入できる？",
            a: "できません。ケタミンは麻薬で麻薬研究者免許が必要、チレタミン・ゾラゼパム混合物は国内未承認で輸入手続きが必要かつ用途が学術研究・試験検査に限られ、メデトミジン・キシラジンは獣医師の処方箋または指示が必要です（環境省）。",
            aText: "できません。ケタミンは麻薬で麻薬研究者免許が必要、チレタミン・ゾラゼパム混合物は国内未承認で輸入手続きが必要かつ用途が学術研究・試験検査に限られ、メデトミジン・キシラジンは獣医師の処方箋または指示が必要です（環境省）。",
          },
          {
            q: "クマに麻酔を打てるのは獣医師だけ？",
            a: "クマは獣医師法の診療対象動物にあたらないため、投与そのものに獣医師の資格は必要ないとされています。ただし薬の購入・管理には手続きが必要で、経験と知識のある人が担当する体制が前提です。",
            aText: "クマは獣医師法の診療対象動物にあたらないため、投与そのものに獣医師の資格は必要ないとされています。ただし薬の購入・管理には手続きが必要で、経験と知識のある人が担当する体制が前提です。",
          },
          {
            q: "クマよけスプレーは麻酔代わりになる？",
            a: "なりません。スプレーは目や鼻への刺激でクマを一時的に退かせるもので、意識を失わせる作用はありません。",
            aText: "なりません。スプレーは目や鼻への刺激でクマを一時的に退かせるもので、意識を失わせる作用はありません。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>

      <h2 id="references">参考文献</h2>
      <References
        items={[
          {
            title: "麻酔によるクマの捕獲体制構築 〜人の日常生活圏における麻酔（麻酔銃、吹き矢）を用いたクマの捕獲体制の構築等に関する参考資料〜",
            citation: <>環境省 自然環境局（2026 年 7 月、9 月修正）</>,
            href: "https://www.env.go.jp/nature/choju/effort/effort12/kuma-oshirase-r080724-1.pdf",
            linkText: "環境省（PDF）→",
          },
        ]}
      />

      <p className="mt-6">
        <strong>関連リンク:</strong>{" "}
        <Link href="/articles/bear-aging">クマの老化と寿命</Link> /{" "}
        <Link href="/articles/bear-laws">クマと法律 — 駆除・所有・狩猟</Link> /{" "}
        <Link href="/articles/culling-debate">クマの駆除・賛否・倫理</Link>
      </p>
    </ArticleShell>
  );
}
