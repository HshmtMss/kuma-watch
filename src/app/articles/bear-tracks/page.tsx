import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-tracks")!;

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
        <strong>結論</strong>: 山中で痕跡を読めると、<strong>クマの存在に「事前に」気づける</strong>。
        足跡・糞・木の爪痕・食痕の見分け方を覚えると、遭遇前に進路変更できる確率が上がります。
        新しい痕跡を見たら、その日はそのエリアを避けるのが基本です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            痕跡を読めると<strong>クマの存在に「事前に」気づける</strong>。
          </>,
          <>
            <strong>足跡・糞・木の爪痕・食痕</strong>の見分けで遭遇前に進路変更できる。
          </>,
          <>
            <strong>新しい痕跡を見たら、その日はそのエリアを避ける</strong>のが基本。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "tracks", title: "足跡 — 5 本指と独特の形" },
          { id: "scat", title: "糞 — 食性が分かる" },
          { id: "claw-marks", title: "木の爪痕・噛み痕" },
          { id: "feeding", title: "食痕 — 食べ物の残骸" },
          { id: "freshness", title: "痕跡の「新しさ」を判断する" },
          { id: "behavior", title: "痕跡を見つけたときの行動" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="tracks">足跡 — 5 本指と独特の形</h2>
      <p>
        クマの足跡は他の動物と区別しやすい特徴があります。
      </p>
      <ul>
        <li><strong>5 本の指</strong>: 指が横に並ぶように残る (犬・キツネは 4 本)</li>
        <li><strong>足の裏が大きく明瞭</strong>: 前足は幅広、後足は人の素足に似た細長い形</li>
        <li><strong>爪の跡</strong>: 指の先に爪の跡が残ることがある</li>
        <li><strong>大きさ</strong>: 前足の幅はツキノワグマでおよそ 7〜13cm (山口県で捕獲された個体の計測、平均 9cm 余り)。ヒグマはさらに大きい。泥や雪では実際より大きく残ることがある</li>
      </ul>
      <p>
        泥地・雪上・川岸の砂地が観察ポイント。残雪期や雨上がりは見つけやすい。
      </p>

      <h2 id="scat">糞 — 食性が分かる</h2>
      <p>
        クマの糞は太さ・内容物から識別できます。
      </p>
      <ul>
        <li><strong>大きさ</strong>: 太く量が多い (大きい個体ほど太い)</li>
        <li><strong>形</strong>: 食べたもので変わる。ソフトクリーム状や、自重でつぶれた形になることが多い</li>
        <li><strong>におい</strong>: 獣臭さはほとんどない (果実を食べたあとは甘い香りがすることも)</li>
        <li><strong>内容物</strong>: 季節で大きく変わる
          <ul>
            <li>春: 草・若芽・タケノコの繊維</li>
            <li>夏: アリなどの昆虫の外骨格・果実の種</li>
            <li>秋: ドングリの殻・栗の皮</li>
            <li>動物質: シカの毛・骨片など</li>
          </ul>
        </li>
        <li><strong>色</strong>: 食べたもので様々。時間がたつと表面から黒っぽくなる</li>
      </ul>
      <p>
        糞の <strong>色・湿度・匂い</strong> から「いつのものか」がある程度判断できます。
        食性の詳細は <Link href="/articles/diet">クマの食性</Link> を参照。
      </p>

      <h2 id="claw-marks">木の爪痕・噛み痕</h2>
      <p>
        クマは木に痕跡を残します。
      </p>
      <ul>
        <li><strong>爪痕</strong>: 木に登ったときに幹に残る、平行に並んだ引っかき傷</li>
        <li><strong>樹皮はぎ (クマハギ)</strong>: スギ・ヒノキなどの樹皮を剥がした跡。歯型が残ることも</li>
        <li><strong>背こすり木</strong>: 背中を木にこすりつけた跡。毛が付いていることもあり、匂いによるやりとりと考えられている</li>
        <li><strong>クマ棚</strong>: 木に登って実のついた枝をたぐり寄せて折り、その枝が樹上に棚のように積み重なった跡。カキなどの果樹でも見られる</li>
      </ul>

      <h2 id="feeding">食痕 — 食べ物の残骸</h2>
      <p>
        クマが食事した跡 (食痕) もはっきり残ります。
      </p>
      <ul>
        <li><strong>朽木がひっくり返されている</strong>: アリ・幼虫を探した跡</li>
        <li><strong>ハチの巣を壊した跡</strong>: 木のうろの巣を取ろうとして周りの樹皮をはいだ跡など</li>
        <li><strong>果樹の周りの食い残し</strong>: 枝折れや食べかす。リンゴやナシは芯を残すことが多い</li>
        <li><strong>シカの死骸が土や枝で覆われている</strong>: クマ (特にヒグマで知られる) が餌を隠している (「土まんじゅう」)。見つけたら近づかずに離れる</li>
      </ul>

      <h2 id="freshness">痕跡の「新しさ」を判断する</h2>
      <p>
        痕跡が「いつの」ものかが、行動判断の核心です。
      </p>
      <ul>
        <li>
          <strong>足跡</strong>:
          縁がシャープで雨・風・他の動物に乱されていない → 新しい可能性。ただし、いつの足跡かを正確に見分けるのは難しい
        </li>
        <li>
          <strong>糞</strong>:
          表面が湿っていて、においが残っている → 新しい可能性。乾燥してパサパサ → 時間がたっている
        </li>
        <li>
          <strong>爪痕</strong>:
          いつ付いたかの見分けは専門家でも難しい。古く見えても油断しない
        </li>
        <li>
          <strong>食痕</strong>:
          食べかすが乾いておらず、まだ新鮮 → 新しい可能性
        </li>
      </ul>
      <p>
        いずれも天候や場所で変わるおおまかな目安です。
        新しい痕跡 = クマがまだ近くにいる可能性がある。引き返す判断の目安になります。
      </p>

      <h2 id="behavior">痕跡を見つけたときの行動</h2>
      <ol>
        <li><strong>新しい痕跡を見つけたら、その先には進まず引き返す</strong>: 1 つだけでも同じです (環境省の出没対応マニュアルもこう呼びかけています)</li>
        <li><strong>新しい痕跡がいくつもある</strong>: 付近で活動中のクマがいる可能性が高い。その日はエリアごと避ける</li>
        <li><strong>子連れの痕跡 (大小の足跡が並ぶ)</strong>: 近くに母グマがいる前提で、すぐにその場を離れる</li>
        <li><strong>「土まんじゅう」 (隠した餌) を見つけた</strong>: すぐに離れる。クマが戻ってくる可能性が高い</li>
        <li><strong>場所・時間・状況を記録して自治体に連絡</strong>: 後から来る登山者や地域の人の情報源になる</li>
      </ol>
      <p>
        遭遇予防の延長として、日常の山行で「痕跡の読み」を習慣にすることが安全につながります。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "クマの足跡と犬の足跡の違いは?",
            a: (
              <>
                犬は 4 本指です。クマは 5 本指で、足の裏の跡が大きく、後足は人の素足に似た細長い形になるのが特徴です。幅の広い 5 本指の足跡を見たらクマを疑ってください。
              </>
            ),
            aText:
              "犬は 4 本指です。クマは 5 本指で、足の裏の跡が大きく、後足は人の素足に似た細長い形になるのが特徴です。幅の広い 5 本指の足跡を見たらクマを疑ってください。",
          },
          {
            q: "新しいクマの糞を見つけたが、どうする?",
            a: (
              <>
                新しいものなら、近くにクマが残っている可能性があります。その先には進まず、来た道を引き返してください。見つけた場所と時間を記録して自治体に連絡すると、地域の情報源になります。
              </>
            ),
            aText:
              "新しいものなら、近くにクマが残っている可能性があります。その先には進まず、来た道を引き返してください。見つけた場所と時間を記録して自治体に連絡すると、地域の情報源になります。",
          },
          {
            q: "土まんじゅうって何?",
            a: (
              <>
                クマ (特にヒグマで知られる) が食料 (シカの死骸など) を土や枝で覆って隠した跡です。近くにクマがいて戻ってくる可能性が高い。発見したら即その場を離れ、自治体や警察に連絡してください。最も危険な痕跡の 1 つです。
              </>
            ),
            aText:
              "クマ (特にヒグマで知られる) が食料 (シカの死骸など) を土や枝で覆って隠した跡です。近くにクマがいて戻ってくる可能性が高い。発見したら即その場を離れ、自治体や警察に連絡してください。",
          },
          {
            q: "痕跡を写真に撮って共有したい",
            a: (
              <>
                安全が確保できた距離からなら写真撮影は OK で、GPS 座標と合わせて自治体・くまウォッチの <Link href="/submit">投稿フォーム</Link> に共有すると地域の情報源として役立ちます。ただし「痕跡が新しい = クマが近い」前提で、撮影に夢中になりすぎないよう注意してください。
              </>
            ),
            aText:
              "安全が確保できた距離からなら写真撮影は OK で、GPS 座標と合わせて自治体・くまウォッチの投稿フォームに共有すると地域の情報源として役立ちます。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：足跡の大きさ・糞の特徴・痕跡の新しさの目安・土まんじゅうの説明を県などの資料に合わせて直し、痕跡を見つけたら 1 つでも引き返すよう環境省の指針に合わせました。</p>
    </ArticleShell>
  );
}
