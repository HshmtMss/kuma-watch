import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("winter")!;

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
        <strong>結論</strong>: 「冬はクマがいない」は誤解です。冬眠に入るのが遅れたり、冬の間に動いたりする個体 (<strong>穴持たず</strong>) がおり、秋に大量出没した年は 12 月以降も出没情報が続きます。
        スキー場・冬山登山・スノーシューでも油断せず、雪上の足跡や食痕に注意してください。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            <strong>「冬はクマがいない」は誤解</strong>。冬に活動する個体（穴持たず）もいる。
          </>,
          <>
            <strong>秋に大量出没した年</strong>は 12 月以降も出没情報が続く。
          </>,
          <>
            スキー場・冬山でも油断せず、<strong>雪上の足跡・食痕</strong>に注意する。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "hibernation", title: "クマの冬眠とは" },
          { id: "anamotanazu", title: "穴持たず — 冬眠しないクマ" },
          { id: "ski", title: "スキー場・スノボでの遭遇" },
          { id: "winter-mountain", title: "冬山登山のリスク" },
          { id: "snow-tracks", title: "雪上の痕跡を読む" },
          { id: "warming", title: "気候変動の影響" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="hibernation">クマの冬眠とは</h2>
      <p>
        ツキノワグマ・ヒグマとも、おおむね 11 月下旬〜12 月頃に冬眠に入り、3〜5 月頃まで冬眠します (地域や個体で前後します)。
        体温は通常より数度下がる程度ですが、代謝や心拍数は大きく低下し、餌は基本的に食べません。
        冬眠場所は岩の隙間・樹洞・木の根元のすき間 (根上がり) などが多く、自分で土を掘ることもあります。
      </p>
      <p>
        妊娠中のメスは冬眠中 (1 月下旬〜2 月上旬頃) に出産し、子グマは穴の中で数ヶ月過ごしてから、春に母グマと一緒に外に出てきます。
      </p>

      <h2 id="anamotanazu">穴持たず — 冬眠しないクマ</h2>
      <p>
        冬の間も活動しているクマは「穴持たず」と呼ばれます。秋の食料不足で十分な脂肪を蓄えられなかった個体が冬眠に入れずに動き回る、と言われています。
      </p>
      <ul>
        <li>食べ物を探して人里に近づくことがある</li>
        <li>雪上を歩き回り、痕跡が残るので発見しやすい</li>
        <li>1915 年 12 月の三毛別事件 (北海道) のように、冬眠期に入る時期にもヒグマによる重大な人身被害が起きた例がある</li>
        <li>環境省の出没情報 (速報値・北海道を除く) では、12〜2 月の出没件数は 2022 年度の約 280 件に対し、秋に大量出没した 2023 年度は約 1,100 件、2025 年度は約 2,600 件だった (2024 年度は約 1,000 件)</li>
      </ul>

      <h2 id="ski">スキー場・スノボでの遭遇</h2>
      <p>
        スキー場やその周辺でクマが目撃されることもあります。特に次のような場面に注意します。
      </p>
      <ul>
        <li>ゲレンデ脇の林間コース・コース外の樹林帯</li>
        <li>ナイター営業中の照明の届かないエリア</li>
        <li>レストハウス周辺の生ゴミ</li>
        <li>春スキーのシーズン (3〜4 月) は冬眠明けの個体と重なる</li>
      </ul>
      <p>
        スキー場経営側もクマ対策をとっていますが、利用者個人もコース外への侵入は避け、薄暗い時間帯のナイター利用は慎重にしてください。
      </p>

      <h2 id="winter-mountain">冬山登山のリスク</h2>
      <p>
        冬山登山者がクマに遭遇する可能性は低いものの、ゼロではありません。
      </p>
      <ul>
        <li>低山・中山の冬季登山では穴持たずに遭遇する可能性</li>
        <li>テント泊では冬でも食料・ゴミの管理を徹底する</li>
        <li>春に近い 3〜4 月の残雪期は冬眠明けと重なる</li>
      </ul>

      <h2 id="snow-tracks">雪上の痕跡を読む</h2>
      <p>
        雪上はクマの痕跡を見つけやすい場所です。
      </p>
      <ul>
        <li><strong>足跡</strong>: 5 本指の前足・後足の特徴的な形 (詳細は <Link href="/articles/bear-tracks">クマの足跡・糞・食痕の見分け方</Link>)</li>
        <li><strong>ラッセル跡</strong>: 雪を掻き分けた跡が線状に残る</li>
        <li><strong>糞</strong>: 雪の上では糞が目につきやすい</li>
        <li><strong>休憩跡</strong>: 雪を踏み固めた寝床のようなくぼみ</li>
      </ul>
      <p>
        新しい (=その日のうちの) 痕跡を見たら、無理せず引き返す判断を。
      </p>

      <h2 id="warming">気候変動の影響</h2>
      <p>
        暖冬や秋の食べ物の状況によって、冬眠の時期が変わる可能性が指摘されています。
        ただし、日本で冬眠期間が全体として短くなっているかどうかは、まだはっきりしたデータがありません。
      </p>
      <ul>
        <li>冬眠に入るのが遅れる (12 月以降も活動する個体がいる)</li>
        <li>冬の間に動き回る個体が出る (1〜2 月にも出没情報がある)</li>
      </ul>
      <p>
        詳細は <Link href="/articles/why-increasing">なぜ出没が増えているのか</Link> を参照してください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "冬山なら絶対安全?",
            a: (
              <>
                絶対安全ではありません。穴持たずや冬眠の浅い個体に遭遇する可能性はゼロではありません。雪上の足跡・痕跡には常に目を配ってください。
              </>
            ),
            aText:
              "絶対安全ではありません。穴持たずや冬眠の浅い個体に遭遇する可能性はゼロではありません。雪上の足跡・痕跡には常に目を配ってください。",
          },
          {
            q: "スキー場で目撃情報があったら?",
            a: (
              <>
                ゲレンデ脇の樹林帯・コース外には絶対に立ち入らず、ナイターは敬遠してください。スキー場側の指示に従い、必要なら別エリアの利用に切り替えるのが安全です。
              </>
            ),
            aText:
              "ゲレンデ脇の樹林帯・コース外には絶対に立ち入らず、ナイターは敬遠してください。スキー場側の指示に従い、必要なら別エリアの利用に切り替えるのが安全です。",
          },
          {
            q: "穴持たずに遭遇したらどうする?",
            a: (
              <>
                基本の遭遇対処 (<Link href="/articles/encounter">距離別の対処</Link>) は変わりません。走らず、クマを見ながらゆっくり離れ、スプレーをすぐ取り出せる体勢で。
              </>
            ),
            aText:
              "基本の遭遇対処 (距離別の対処) は変わりません。走らず、クマを見ながらゆっくり離れ、スプレーをすぐ取り出せる体勢で。",
          },
          {
            q: "冬眠中のクマの巣穴を見つけたら?",
            a: (
              <>
                絶対に近づかないでください。冬眠中のクマも人の気配で目を覚まし、防衛的に攻撃してくることがあります。出産直後のメス・子グマがいる場合は特に危険です。発見した場所は通報し、自治体・専門家に判断を任せてください。
              </>
            ),
            aText:
              "絶対に近づかないでください。冬眠中のクマも人の気配で目を覚まし、防衛的に攻撃してくることがあります。出産直後のメス・子グマがいる場合は特に危険です。発見した場所は通報し、自治体・専門家に判断を任せてください。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：冬眠の時期・冬眠場所と冬の出没件数を環境省の資料に合わせて直し、裏付けの取れない記述を削ったり弱めたりしました。</p>
    </ArticleShell>
  );
}
