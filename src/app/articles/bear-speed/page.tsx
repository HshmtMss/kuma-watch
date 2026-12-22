import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-speed")!;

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
        <strong>結論</strong>: クマの最高速度は<strong>ツキノワグマで時速約 40km、
        ヒグマで時速約 50km</strong>。
        短い距離での速さは人間の全力疾走を上回り、トレーニングを積んだ陸上選手でも逃げ切れません。
        坂や斜面なら逃げ切れるという根拠もありません。だから「逃げる」は対策ではなく、
        「逃げない」が最初の選択肢になります。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            最高速度はツキノワグマ<strong>約40km/h</strong>、ヒグマ<strong>約50km/h</strong>。陸上選手でも逃げ切れない。
          </>,
          <>
            <strong>坂・斜面</strong>でも逃げ切れる保証はなく、クマは<strong>泳ぎも木登りも得意</strong>。
          </>,
          <>
            だから「逃げる」は対策にならない。<strong>「逃げない」が最初の選択肢</strong>になる。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "speed", title: "クマはどれくらい速いのか" },
          { id: "vs-human", title: "人間と比較すると" },
          { id: "why-fast", title: "なぜそんなに速いのか — 体格と筋力" },
          { id: "terrain", title: "坂・斜面・水・木では?" },
          { id: "what-to-do", title: "「逃げない」が正解な理由" },
          { id: "exception", title: "走る場面が許されるか" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="speed">クマはどれくらい速いのか</h2>
      <ul>
        <li>
          <strong>ツキノワグマ</strong>: 時速 40km 以上 (資料によっては時速 50km 程度)。
          短い距離なら全力で走れます。
        </li>
        <li>
          <strong>ヒグマ (北海道のエゾヒグマ・北米のグリズリー)</strong>:
          短い距離なら時速 50km 以上 (北米のヒグマで時速約 56km とする資料もあります)。
        </li>
      </ul>
      <p>
        いずれも短い距離での瞬間的な速さですが、人間が走って逃げ切れる相手ではありません。
      </p>

      <h2 id="vs-human">人間と比較すると</h2>
      <ul>
        <li>
          <strong>一般の成人</strong>:
          全力で走っても、下の世界記録よりずっと遅い速さです。
        </li>
        <li>
          <strong>陸上世界記録</strong>:
          ウサイン・ボルトの 100m 世界記録 (9.58 秒) は平均で時速約 37.6km、瞬間最高でも時速 44km 前後。
          これは世界最速の人の記録で、一般の人はずっと遅い。
        </li>
      </ul>
      <p>
        つまり <strong>「人間は走ってクマから逃げ切れない」</strong> が結論です。
        詳細な対処は<Link href="/articles/encounter">遭遇したらどうする</Link>を参照。
      </p>

      <h2 id="why-fast">なぜそんなに速いのか — 体格と筋力</h2>
      <p>
        クマはずんぐりした見た目に反して、重い体を一気に加速できる力強い体をしています。
      </p>
      <ul>
        <li>
          <strong>体重</strong>: ツキノワグマ 60〜120kg 程度、ヒグマはオス約 150〜400kg・メス約 100〜200kg。
          どちらもオスの方が大きく、秋は冬眠に備えて体重が増えるなど季節でも変わります。
        </li>
        <li>
          <strong>筋力と爪</strong>: 上腕の筋肉が発達し、可動域の広い関節と鋭い爪を持ちます。
        </li>
      </ul>

      <h2 id="terrain">坂・斜面・水・木では?</h2>
      <p>
        「下りなら逃げ切れる」「水に入れば逃げ切れる」「木に登れば逃げ切れる」 —
        いずれも当てにできない俗信です。
      </p>
      <ul>
        <li>
          <strong>坂・斜面</strong>:
          「クマは下り坂が苦手」といった話に確かな裏付けはありません。斜面なら逃げ切れると考えないでください。
        </li>
        <li>
          <strong>水</strong>:
          クマは泳ぎが得意です。水に入っても逃げ切れるとは限りません。
        </li>
        <li>
          <strong>木登り</strong>:
          ツキノワグマは木登りが得意です。ヒグマも、体の大きな成獣のオスなどを除けば基本的に木登りが得意。
          木に登っても安全ではありません。
        </li>
      </ul>

      <h2 id="what-to-do">「逃げない」が正解な理由</h2>
      <p>
        走って逃げ切れない以上、取るべき行動は次の順番になります。
      </p>
      <ol>
        <li>
          <strong>背中を見せて走らない</strong>:
          クマは逃げるものを追いかける傾向があり、背中を見せて逃げ出すと攻撃性を高めることがあります。
        </li>
        <li>
          <strong>クマを見ながら、ゆっくり後退</strong>:
          落ち着いて距離をとり、静かにエリアから離れる。
        </li>
        <li>
          <strong>距離が近ければスプレーを構える</strong>:
          クマ撃退スプレーを携行していれば、攻撃を回避できる可能性が高くなります。クマが 5〜10m まで近づいたら、顔 (目・鼻) に向けて噴射します。
          詳細は<Link href="/articles/bear-spray">クマよけスプレーの使い方</Link>。
        </li>
        <li>
          <strong>接触が避けられなければ防御姿勢</strong>:
          両腕で顔面や頭部を覆い、すぐにうつ伏せになる
          (<Link href="/articles/playing-dead">死んだふりは効くのか</Link>を参照)。
        </li>
      </ol>

      <h2 id="exception">走る場面が許されるか</h2>
      <p>
        次のような場面でも、慌てて走らずに動くのが基本です。
      </p>
      <ul>
        <li>
          <strong>クマがこちらに気づいていない</strong>:
          落ち着いて、走らずに静かにその場から立ち去る。急に大声を出したり急な動きをしたりしない。
        </li>
        <li>
          <strong>すぐ近くに建物・車がある</strong>:
          中に入ってドアを閉められれば身を守りやすくなります。ただし慌てて走り出さず、クマから目を離さずに移動してください。屋外で長い距離を走って逃げるのは無意味です。
        </li>
      </ul>
      <p>
        基本姿勢は「走らない」です。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "クマは長距離も速いの? それとも短距離だけ?",
            a: (
              <>
                短い距離なら最高速度に近い速さで走れます。長い距離をどれくらいの速さで走り続けられるかは
                はっきりしたデータが少ないものの、短い距離の速さだけでも人間が走って逃げ切れる相手ではありません。
              </>
            ),
            aText:
              "短い距離なら最高速度に近い速さで走れます。長い距離のデータは少ないものの、短い距離の速さだけでも人間が走って逃げ切れる相手ではありません。",
          },
          {
            q: "車には逃げ切れる?",
            a: (
              <>
                時速 50km 以上で走っている車なら理論上は引き離せますが、
                近い距離から発進・加速する間に追いつかれるおそれがあります。
                徒歩で走って逃げ切ることはできません。車に乗ったらドアロック・窓閉めを最初に。
              </>
            ),
            aText:
              "車が時速 50km 以上で走っていれば引き離せますが、近距離からの加速中は追いつかれるおそれがあります。乗ったらドアロックと窓閉めを最初に行ってください。",
          },
          {
            q: "山で背を向けて走り出してしまったが、撃退できた事例もある?",
            a: (
              <>
                逃げ切れた事例がまったくないわけではありません。
                ただし走って逃げるとかえって追いかけられやすく、
                「逃げ切れた事例」を根拠に走り出すのは避けてください。
              </>
            ),
            aText:
              "稀な成功例はありますが、走って逃げるとかえって追いかけられやすく、走り出すべきではありません。",
          },
          {
            q: "走力を考えると、結局何が一番効くの?",
            a: (
              <>
                走力差は埋まらないので、対策の主軸は「遭遇しない (鈴・声・複数人)」と
                「至近距離になったときのクマ撃退スプレー」の 2 本柱です。
                走って逃げる選択肢は最初から除外してください。
              </>
            ),
            aText:
              "走力差は埋まらないため、対策は遭遇予防 (鈴・声・複数人) とスプレー携行の 2 本柱が中心です。走って逃げる選択肢は除外してください。",
          },
        ]}
      />
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：クマの速さ・体重・坂や斜面での動き・遭遇時の行動について、環境省の資料などと照らし合わせ、裏付けのない記述を削除・修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：スプレーを使う距離を「射程 5m 程度」から、環境省の推奨要件や政府広報に合わせた「クマが 5〜10m まで近づいたら」に改めました。</p>
    </ArticleShell>
  );
}
