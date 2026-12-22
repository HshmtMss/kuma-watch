import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("urban-encounter")!;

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
        <strong>結論</strong>: 市街地・住宅街でクマに遭遇したら、
        <strong>屋内退避 → 110 番 → 自治体通報</strong>の順序が基本。
        山中とは違い、自分で追い払おうとせず、警察・自治体・猟友会の対処を待ちます。
        子供・高齢者・通学路の場面では特に「走らない・建物に入る」を最優先に。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            市街地の遭遇は<strong>屋内退避→110番→自治体通報</strong>の順が基本。
          </>,
          <>
            山中と違い<strong>自分で追い払わず</strong>、警察・自治体・猟友会の対処を待つ。
          </>,
          <>
            子供・高齢者は<strong>「走らない・建物に入る」</strong>を最優先に。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-urban", title: "なぜ市街地に出てくるのか" },
          { id: "first-action", title: "見かけた瞬間にやること" },
          { id: "with-children", title: "子供がいるとき" },
          { id: "report", title: "通報の流れと使う番号" },
          { id: "avoid", title: "市街地でやってはいけないこと" },
          { id: "after", title: "目撃後の数日間" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-urban">なぜ市街地に出てくるのか</h2>
      <p>
        近年、市街地や住宅地にもクマが出没するようになっています。背景には:
      </p>
      <ul>
        <li>
          <strong>餌場の縮小</strong>:
          山のドングリ・ブナの実が凶作の年は、人里の柿・栗・生ゴミが代替餌になる。
          <Link href="/articles/why-increasing">なぜ出没が増えているのか</Link>を参照。
        </li>
        <li>
          <strong>里山の崩壊</strong>:
          人と山の境界 (緩衝帯) が放棄され、クマが連続的に住宅地まで降りられる経路に。
        </li>
        <li>
          <strong>「人慣れ個体」の増加</strong>:
          一度人里で食料を得たクマは学習し、その場所に執着して出没を繰り返す。
        </li>
        <li>
          <strong>都市部の緑地</strong>:
          河川敷・河畔林・都市公園など、森林から連続する緑地はクマの移動ルートになり、山から離れた市街地への侵入経路にもなる。
        </li>
      </ul>

      <h2 id="first-action">見かけた瞬間にやること</h2>
      <ol>
        <li>
          <strong>(0 秒) その場で止まる</strong>:
          走らない・大声を出さない。クマがまだ気づいていない可能性もある。
        </li>
        <li>
          <strong>(すぐに) 屋内 / 車内へ静かに移動</strong>:
          背中を見せて走らず、クマを見ながらゆっくり後ずさりして離れ、コンビニ・住宅・店舗・駐車場の車などに退避。柵の内側やガラス越しは安全とは言えない。屋内では窓や出入口から離れる。
        </li>
        <li>
          <strong>(屋内) 周りの人に知らせる</strong>:
          屋内に入ってから「クマがいます、中に入って!」と周囲に知らせる。屋外で叫ぶとクマを刺激する。
        </li>
        <li>
          <strong>(屋内) 110 番</strong>:
          場所・方角・個体の大きさ・人や子供の有無を伝える。
        </li>
        <li>
          <strong>(屋内) 自治体・学校に連絡</strong>:
          通学時間帯なら学校・教育委員会へ。商業地区なら商店会へ。
        </li>
      </ol>

      <h2 id="with-children">子供がいるとき</h2>
      <p>
        通学路・公園・住宅街での「子供 + クマ」は特に警戒が必要な場面です。
      </p>
      <ul>
        <li>
          <strong>小さな子供はすぐに抱き上げる</strong>:
          走らせない。叫ばせない。
        </li>
        <li>
          <strong>抱えたままゆっくり屋内へ</strong>:
          クマを見ながら静かに離れ、近くの建物に入る。
        </li>
        <li>
          <strong>近くの大人・店舗に助けを求める</strong>:
          手を上げて静かに合図。
        </li>
        <li>
          <strong>学校・保護者間 LINE で即時共有</strong>:
          後続の子供を巻き込まないため。
        </li>
      </ul>
      <p>
        通学路の事前対策は<Link href="/articles/school-route">通学路のクマ対策</Link>を参照。
      </p>

      <h2 id="report">通報の流れと使う番号</h2>
      <ul>
        <li>
          <strong>110 番</strong>:
          市街地・住宅地でクマを見たら、距離にかかわらず通報。最優先。
        </li>
        <li>
          <strong>119 番</strong>:
          負傷者がいる場合。クマ襲撃後の<Link href="/articles/first-aid">応急処置</Link>と並行。
        </li>
        <li>
          <strong>市町村の鳥獣担当課・防災担当</strong>:
          110 番に加えて、地域の情報共有として連絡 (平日昼間など)。
        </li>
        <li>
          <strong>くまウォッチの<Link href="/submit">投稿フォーム</Link></strong>:
          地域住民への共有として併用。後日でも遅くない。
        </li>
      </ul>

      <h2 id="avoid">市街地でやってはいけないこと</h2>
      <ul>
        <li>
          <strong>近づいて写真を撮る</strong>:
          クマが身を守ろうとして攻撃してくる (防衛的な攻撃) おそれがある。
        </li>
        <li>
          <strong>追いかけて様子を見る</strong>:
          専門家でない人の追跡は事故誘発要因。
        </li>
        <li>
          <strong>家庭ゴミ・生ゴミを通常通り出す</strong>:
          生ゴミは屋内で保管し、収集日の朝に出す。目撃のあった日は特に徹底する。
        </li>
        <li>
          <strong>柿・栗の落果を放置</strong>:
          「クマの餌場」を作らないため、収穫物・落果は放置せず早めに片付ける。
          詳細は<Link href="/articles/home-protection">自宅・果樹園のクマ対策</Link>。
        </li>
        <li>
          <strong>「もう離れたから大丈夫」と判断</strong>:
          クマが近くにとどまっていたり、同じ場所に戻ってきたりすることがあります。
        </li>
      </ul>

      <h2 id="after">目撃後の数日間</h2>
      <ul>
        <li>
          <strong>同じ時間帯・同じルートを避ける</strong>:
          餌のある場所には繰り返し来ることがあります。
        </li>
        <li>
          <strong>家族で目撃マップを共有</strong>:
          自治体の防災メール、くまウォッチの<Link href="/">出没マップ</Link>を活用。
        </li>
        <li>
          <strong>近隣の餌場対策</strong>:
          柿の木に電気柵を設置するなど、再来訪を防ぐ
          (<Link href="/articles/electric-fence">電気柵の張り方</Link>)。
        </li>
        <li>
          <strong>登下校・買い物時間を調整</strong>:
          明け方や夕方の薄暗い時間を避け、複数人で行動。
        </li>
      </ul>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "市街地でもスプレーは持ち歩いた方がいい?",
            a: (
              <>
                消費者庁は、クマ撃退スプレーは必要なとき以外は持ち歩かず、人の多い場所では取り出さないよう呼びかけています。
                携行する場合はすぐ取り出せるよう身に着け、人に吹きかけないよう注意が必要です。
                市街地では屋内退避が間に合うなら退避を最優先にしてください。
              </>
            ),
            aText:
              "消費者庁は、クマ撃退スプレーは必要なとき以外は持ち歩かず、人の多い場所では取り出さないよう呼びかけています。市街地では屋内退避が間に合うなら退避を最優先にしてください。",
          },
          {
            q: "車内ならクマから安全?",
            a: (
              <>
                ドアと窓を閉めた車内は、屋外にいるよりは安全な避難場所です (自治体も家や車への避難を呼びかけています)。
                車外には出ず、クマが離れたことを確認してから動いてください。
              </>
            ),
            aText:
              "ドアと窓を閉めた車内は、屋外にいるよりは安全な避難場所です。車外には出ず、クマが離れたことを確認してから動いてください。",
          },
          {
            q: "目撃したが警察に通報すべきか迷うレベルだった",
            a: (
              <>
                市街地・住宅地でクマを見たら、距離にかかわらず 110 番してください。あわせて市町村の鳥獣担当課にも共有してください。
                数日内の市街地巡回・餌場対策の判断材料になります。
                くまウォッチの<Link href="/submit">投稿</Link>も併用できます。
              </>
            ),
            aText:
              "市街地・住宅地でクマを見たら、距離にかかわらず 110 番してください。あわせて市町村の鳥獣担当課にも共有を。くまウォッチの投稿フォームも併用できます。",
          },
        ]}
      />

      <ArticleSummary
        points={[
          "市街地でクマを見たら、屋内退避 → 110 番 → 自治体通報の順序。",
          "走らない・大声を出さない・近づいて撮影しない。",
          "小さな子供はすぐに抱き上げ、走らせず・叫ばせず、ゆっくり屋内へ。",
          "生ゴミは屋内保管して収集日の朝に出し、落果は早めに片付けて餌場を作らない。",
          "数日は同じ時間帯のルートを避け、複数人で行動する。",
        ]}
        footer="市街地に降りたクマは、近くにとどまったり戻ってきたりすることがあります。家族で目撃マップを共有して再来訪に備えましょう。"
      />
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：公的機関の資料と照らし合わせ、子供を連れているときの動き方、車内での待機、クマ撃退スプレーの持ち歩き、ゴミ出しなどの記述を修正しました。</p>
    </ArticleShell>
  );
}
