import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("cub-handling")!;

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
      <p className="lead">
        <strong>結論</strong>: 山中で子グマだけが見えても、<strong>近くに母グマがいる可能性が非常に高い</strong>。母グマがいる前提で行動してください。
        母グマは子を守ろうと攻撃的になりやすく、特に注意が必要な場面です。
        子グマを見たらすぐに「立ち去る」判断を。撫でる・写真を撮るは絶対 NG。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            子グマだけが見えても<strong>近くに母グマがいる可能性が非常に高い</strong>。いる前提で動く。
          </>,
          <>
            <strong>母グマは子を守ろうと攻撃的になりやすい</strong>。特に注意が必要な場面。
          </>,
          <>
            子グマを見たら<strong>すぐに「立ち去る」</strong>。撫でる・写真を撮るは絶対NG。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "alone", title: "「子グマだけ」でも母グマがいると考える" },
          { id: "where-mother", title: "母グマはどこにいる?" },
          { id: "leave", title: "立ち去り方" },
          { id: "never-do", title: "絶対にやってはいけないこと" },
          { id: "report", title: "通報するべきか" },
          { id: "orphan", title: "明らかに親が居なさそうな場合" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="alone">「子グマだけ」でも母グマがいると考える</h2>
      <p>
        山中で 1 才以下の子グマを見たとき、それが「単独行動」している可能性は低い。
        子グマが母親と行動を共にする期間は、ツキノワグマで 1 年半ほど、ヒグマで 1 年半〜2 年半ほどです。
        つまり子グマが見える場所には、母グマもいる可能性が非常に高い。
      </p>
      <p>
        子グマだけが視野に入っているときは、「母グマが死角にいる」「母グマが人間をすでに察知して構えている」こともあると考えてください。
        母グマがいる前提で動くべき、危険度の高い状況です。
      </p>

      <h2 id="where-mother">母グマはどこにいる?</h2>
      <p>
        母グマがいるかもしれない場所の例:
      </p>
      <ul>
        <li>
          <strong>子グマの背後の藪</strong>:
          子グマの近くの藪など、こちらから見えないところに母グマがいる
        </li>
        <li>
          <strong>子グマと人間の中間</strong>:
          人間と子グマの間に母グマがいることもある
        </li>
        <li>
          <strong>木の下・近くの藪</strong>:
          子グマが木に登っている場合も、母グマが木の下や近くにいることがある
        </li>
        <li>
          <strong>沢の死角・斜面の陰</strong>:
          視覚的に見えない位置で待機している場合
        </li>
      </ul>
      <p>
        母グマがどこにいるか特定できないまま行動するため、「どこにいてもおかしくない」前提で動く必要があります。
      </p>

      <h2 id="leave">立ち去り方</h2>
      <ol>
        <li>
          <strong>動きを止め、子グマと反対方向を確認</strong>
          (母グマの位置を視認できれば最重要情報)
        </li>
        <li>
          <strong>子グマに正面を向けたまま、ゆっくり後退</strong>
          (背中を見せて走るのは絶対 NG)
        </li>
        <li>
          <strong>急に大きな音を立てない</strong>:
          急な大声やホイッスルはクマを驚かせ、どう動くか分からなくなるおそれがある
        </li>
        <li>
          <strong>子グマの視界から消える距離まで離れる</strong>
          (子グマが鳴き声を上げると母グマが駆けつけるおそれがある)
        </li>
        <li>
          <strong>十分に離れたら、子グマのいた場所には戻らない</strong>
          (先へ進むのはあきらめ、引き返す)
        </li>
      </ol>

      <h2 id="never-do">絶対にやってはいけないこと</h2>
      <ul>
        <li>
          <strong>写真を撮る・SNS で共有しようとする</strong>: 母グマが攻撃に転じるおそれがあります
        </li>
        <li>
          <strong>近づく・触る</strong>: 子グマが鳴き声を上げると、母グマが突進してくるおそれがあります
        </li>
        <li>
          <strong>子グマを捕まえる・抱き上げる</strong>: 母グマの攻撃を招くおそれがあります
        </li>
        <li>
          <strong>食べ物を与える</strong>: クマの人慣れを悪化させ、地域全体への危険を増加
        </li>
        <li>
          <strong>背中を見せて走る</strong>: 母グマの追跡本能を刺激
        </li>
      </ul>

      <h2 id="report">通報するべきか</h2>
      <p>
        住宅地・通学路・キャンプ場周辺など、人の活動圏で子グマを見かけた場合は速やかに通報してください。
      </p>
      <ul>
        <li>市町村の鳥獣対策窓口 (役所が開いている時間帯)</li>
        <li>警察 (110 番) — 緊急性が高い、住宅地等の場合</li>
        <li>自治体のクマ目撃通報フォーム (オンライン)</li>
        <li>くまウォッチの <Link href="/submit">投稿フォーム</Link> (二次的な共有)</li>
      </ul>
      <p>
        通報時は「子連れの母グマがいる可能性が高い」と必ず添えること。母グマがどこにいるかは特定できなくても、構えで対応を変えてもらえます。
      </p>

      <h2 id="orphan">明らかに親が居なさそうな場合</h2>
      <p>
        母グマが既に死亡 (交通事故・捕獲) している場合、子グマが孤立することがあります。
        ただし山中で「孤立かどうか」を素人が判断するのは非常に難しい。
        「弱っている子グマを保護したい」と近づくのは、母グマの攻撃を招くおそれがあるうえ、許可なく捕まえれば鳥獣保護管理法に違反するおそれがあります。
      </p>
      <p>
        孤立が疑われる場合でも、自治体の鳥獣対策窓口・野生動物保護センターへ連絡し、専門家の判断を仰いでください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "可愛い子グマの写真を撮るくらいなら大丈夫?",
            a: (
              <>
                絶対 NG です。子グマが鳴き声を上げたり、母グマに見つかったりすると、攻撃に転じるおそれがあります。子連れの母グマとの遭遇は、特に注意が必要です。
              </>
            ),
            aText:
              "絶対 NG です。子グマが鳴き声を上げたり、母グマに見つかったりすると、攻撃に転じるおそれがあります。子連れの母グマとの遭遇は、特に注意が必要です。",
          },
          {
            q: "子グマが鳴いていても無視すべき?",
            a: (
              <>
                はい。鳴き声に近づくのは危険です。母グマが反応して駆けつけるおそれがあります。「鳴き声が聞こえる方向と反対」へ離脱してください。
              </>
            ),
            aText:
              "はい。鳴き声に近づくのは危険です。母グマが反応して駆けつけるおそれがあります。鳴き声が聞こえる方向と反対へ離脱してください。",
          },
          {
            q: "子グマが車道に出てきたらどうする?",
            a: (
              <>
                車のなかに留まり、ゆっくり離れてください。クラクションも母グマを刺激する可能性があるので最小限に。車外に出るのは危険です。
              </>
            ),
            aText:
              "車のなかに留まり、ゆっくり離れてください。クラクションも母グマを刺激する可能性があるので最小限に。車外に出るのは危険です。",
          },
          {
            q: "子グマを抱いて保護したくなるが…",
            a: (
              <>
                絶対にやめてください。母グマの攻撃を招くおそれがあるだけでなく、孤立した個体でも、許可なく野生動物を捕まえることは鳥獣保護管理法で禁じられています。「保護したい」場合でも、まず自治体の鳥獣対策窓口に通報してください。
              </>
            ),
            aText:
              "絶対にやめてください。母グマの攻撃を招くおそれがあるだけでなく、孤立した個体でも、許可なく野生動物を捕まえることは鳥獣保護管理法で禁じられています。保護したい場合でも、まず自治体の鳥獣対策窓口に通報してください。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：公的な指針と照らし合わせ、根拠の確かめられない言い切りを弱め、法律名を現在の「鳥獣保護管理法」に直しました。</p>
    </ArticleShell>
  );
}
