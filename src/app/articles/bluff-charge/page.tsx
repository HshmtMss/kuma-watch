import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bluff-charge")!;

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
        <strong>結論</strong>: クマがこちらに突進してきた場合でも、その<strong>多くは威嚇 (ブラフチャージ)</strong>
        で、直前で止まる、または向きを変えることが多いです。耳や頭の位置が本気の攻撃を見分ける手がかりになると言われますが、とっさに見分けるのは難しいものです。
        威嚇に対して<strong>背を向けて走る</strong>と本気の攻撃を誘発するおそれがあるので、
        クマから目を離さず落ち着いて構え、スプレーを用意するのが基本です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            突進の多くは<strong>威嚇（ブラフチャージ）</strong>で、直前で止まるか向きを変えることが多い。
          </>,
          <>
            <strong>耳や頭の位置</strong>が本気の攻撃を見分ける手がかりになるが、確実ではない。
          </>,
          <>
            背を向けて走ると攻撃を誘発するおそれ。<strong>クマから目を離さず落ち着き、スプレーを構える</strong>。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "what-is", title: "ブラフチャージとは何か" },
          { id: "vs-real", title: "本気の攻撃との見分け方" },
          { id: "during", title: "突進中にやるべきこと・絶対NG" },
          { id: "after", title: "止まった後の行動" },
          { id: "species", title: "ヒグマとツキノワグマで違うか" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="what-is">ブラフチャージとは何か</h2>
      <p>
        ブラフチャージ (bluff charge) は、クマがこちらを威嚇するために行う「途中で停止する突進」です。
        子グマや食べ物を守ろうとしたり、驚いて身を守ろうとしたりするときの防衛的な行動と考えられています。
      </p>
      <ul>
        <li>急速に近づき、直前で止まる、または向きを変える</li>
        <li>前足で地面を叩く・鼻を鳴らす・歯をカチカチ鳴らすといった警告のしぐさを見せることがある</li>
        <li>人が落ち着いて距離をとれば、やがて立ち去る場合がある</li>
      </ul>
      <p>
        北米でよく知られた行動ですが、環境省の「クマ類の出没対応マニュアル」でも日本のクマが見せる行動として紹介されています。
      </p>

      <h2 id="vs-real">本気の攻撃との見分け方</h2>
      <p>
        瞬時に判断するのは難しいですが、北米の国立公園局 (NPS) は次のような目安を挙げています。
      </p>
      <ul>
        <li>
          <strong>ブラフ寄り</strong>:
          頭や耳が上がって前を向いている / 体を大きく見せ、跳ねるように近づく /
          直前で止まるか横へそれる
        </li>
        <li>
          <strong>本気寄り</strong>:
          頭を下げ、耳が後ろに向いている / 勢いを落とさず一直線に向かってくる
        </li>
      </ul>
      <p>
        これはあくまで目安で、確実に見分ける方法はありません。
        接触されたら、うつ伏せになって両腕で顔・頭や首の後ろを守り、リュックは背負ったままにする防御姿勢をとります。
        詳しくは<Link href="/articles/playing-dead">死んだふりは効くのか</Link>を参照。
      </p>

      <h2 id="during">突進中にやるべきこと・絶対NG</h2>
      <p>突進されている数秒の間に、やってはいけないことと、やるべきことです。</p>
      <ul>
        <li>
          <strong>絶対 NG</strong>:
          背を向けて走る / 急に大声で叫ぶ・急な動きをする /
          木に登ろうとする (クマは木登りが得意)
        </li>
        <li>
          <strong>正解</strong>:
          クマから目を離さず、その場で落ち着く / スプレーを構え、クマが 5〜10m まで近づいたら顔 (目・鼻) に向けて噴射 /
          低い落ち着いた声で話しかける
        </li>
      </ul>
      <p>
        スプレーは <Link href="/articles/bear-spray">クマよけスプレーの使い方</Link> 参照。
        ブラフか本気かは途中で見分けられないことも多いので、迫ってきたらためらわず噴射してかまいません。
      </p>

      <h2 id="after">止まった後の行動</h2>
      <ol>
        <li>
          <strong>走らず、クマを見ながらゆっくり後退する</strong>:
          背を向けて走り出すと、追いかけられるおそれがあります。
        </li>
        <li>
          <strong>同じ方向には進まない</strong>:
          クマの逃げた方向には絶対に向かわず、来た道を戻る。
        </li>
        <li>
          <strong>自治体・他の登山者に共有</strong>:
          くまウォッチの<Link href="/submit">投稿フォーム</Link>等で位置と時刻を残す。
        </li>
        <li>
          <strong>けががあれば受診</strong>:
          小さな傷でも、けがをした場合は医療機関を受診する。
        </li>
      </ol>

      <h2 id="species">ヒグマとツキノワグマで違うか</h2>
      <p>
        ヒグマもツキノワグマも、突進して途中で止まる威嚇をすることがあります。種によって頻度がどれだけ違うかを示せるデータはありません。
      </p>
      <ul>
        <li>
          <strong>ヒグマ</strong>: ツキノワグマより体が大きく、接触されれば重いけがにつながる。
          スプレーの射程内で確実に噴射する判断が必要。
        </li>
        <li>
          <strong>ツキノワグマ</strong>: 体は小さくても、至近距離では大けがにつながる。
          特に<Link href="/articles/cub-handling">子グマ連れ</Link>の母グマは子を守ろうと攻撃的になりやすいので要注意。
        </li>
      </ul>
      <p>
        種別差の詳細は<Link href="/articles/species-difference">ツキノワグマとヒグマの違い</Link>。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "突進されたら本能的に逃げてしまいそうだが、訓練できる?",
            a: (
              <>
                完全に克服はできませんが、「動かない・スプレーを抜く」を口頭で繰り返しシミュレーションすると、
                実際の場面で迷いが減ります。とっさにスプレーを使うのは難しいので、
                トレーニング用スプレーなどで、ホルスターから抜いて噴射するまでを事前に練習しておきましょう。
              </>
            ),
            aText:
              "完全に克服はできませんが、動かない・スプレーを抜くを反復シミュレーションすると、実際の場面で迷いが減ります。トレーニング用スプレーなどで、抜いて噴射するまでを事前に練習しておきましょう。",
          },
          {
            q: "ブラフチャージの確率はどれくらい?",
            a: (
              <>
                はっきりした割合を示せる統計はありませんが、北米の国立公園局は、ブラフチャージは本気の突進より多いとしています。
                日本のクマについて割合を示した統計は見当たりません。「突進＝確実に襲われる」ではない、
                ということだけ覚えておくと冷静さを保ちやすくなります。
              </>
            ),
            aText:
              "はっきりした割合を示せる統計はありませんが、北米の国立公園局は、ブラフチャージは本気の突進より多いとしています。突進＝確実に襲われるではないと知っておくと冷静さを保ちやすくなります。",
          },
          {
            q: "スプレーが間に合わなかったら?",
            a: (
              <>
                ブラフなら停止しますが、もし接触されたらうつ伏せになり、両腕で顔・頭や首の後ろを守り、リュックを背負ったままの防御姿勢へ。
                <Link href="/articles/playing-dead">死んだふりは効くのか</Link>と
                <Link href="/articles/first-aid">応急処置と通報</Link>を参照。
              </>
            ),
            aText:
              "ブラフなら停止しますが、接触されたらうつ伏せになり、両腕で顔・頭や首の後ろを守り、リュックを背負ったままの防御姿勢へ。死んだふりの記事と応急処置の記事を参照してください。",
          },
        ]}
      />


      <ArticleSummary
        points={[
          "クマの突進の多くは威嚇 (ブラフチャージ)。直前で止まるか向きを変えることが多い。",
          "「頭を下げ、耳を後ろに向けて一直線」は本気の攻撃の目安。ただし確実には見分けられない。接触されたら防御姿勢。",
          "突進中は背を向けて走らない。クマから目を離さずスプレーを構える。",
          "スプレーはクマが 5〜10m まで近づいたら顔 (目・鼻) に向けて噴射。風向きに注意。",
          "止まったら、クマを見ながらゆっくり後退する。来た道を戻る。",
        ]}
        footer="ブラフチャージは「走らない訓練」が一番の対策。トレーニング用スプレーなどで、抜いて噴射するまでを練習しておきましょう。"
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：環境省のマニュアル等と照らし合わせ、根拠のない見分け方や数字を削り、突進後の行動やスプレーの使い方を公的な指針に合わせて直しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：スプレーを使う距離を「射程 5m 程度」から、環境省の推奨要件や政府広報に合わせた「クマが 5〜10m まで近づいたら」に改めました。</p>
    </ArticleShell>
  );
}
