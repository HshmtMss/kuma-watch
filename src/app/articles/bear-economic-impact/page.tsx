import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-economic-impact")!;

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
            クマによる農作物被害額は<strong>2025年度に約9億円</strong>（前年度から約4.2億円増、農林水産省）。
          </>,
          <>
            観光の機会損失・対策費・医療などの<strong>間接的な負担は全国集計がなく</strong>、金額は分かっていない。
          </>,
          <>
            <strong>農業・観光・自治体財政</strong>の3視点で経済影響は広がる。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "overview", title: "全体像 — 直接損失と間接コスト" },
          { id: "agriculture", title: "農業被害 — 作物・果樹・畜産" },
          { id: "tourism", title: "観光業への影響" },
          { id: "municipal", title: "自治体財政への影響" },
          { id: "personal", title: "個人・家庭への波及" },
          { id: "long-term", title: "長期的な構造変化" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="overview">全体像 — 直接損失と間接コスト</h2>
      <p>
        農林水産省「野生鳥獣による農作物被害状況」によると、
        2025 年度の野生鳥獣による農作物被害額は<strong>全国で 183 億円</strong>。
        このうちクマによる被害は<strong>約 9 億円</strong>で、前年度から約 4.2 億円増えました。
        シカ (約 76 億円) やイノシシに比べると金額は小さいものの、増加が目立っています。
      </p>
      <p>
        一方、林産物・家屋・自動車の被害、人身事故の医療・救助費用、観光業の損失、自治体の対策費は、
        クマに限った全国的な金額の集計がありません。人身被害については、環境省の速報値で
        2025 年度の被害者数は 238 人 (うち死亡 13 人) とされています。
      </p>
      <p className="text-xs text-stone-500">
        ※ 出典: 農林水産省「野生鳥獣による農作物被害状況」、環境省「クマ類による人身被害について (速報値)」。
        数字は随時訂正・更新されるため、最新の値は各官公庁の公表値をご確認ください。
      </p>

      <h2 id="agriculture">農業被害 — 作物・果樹・畜産</h2>
      <p>
        クマによる農業被害には、いくつか特徴があります。
      </p>
      <ul>
        <li>
          <strong>果樹</strong>: リンゴ・カキ・ナシ・クリなどの果実が食べられ、
          枝を手繰り寄せて折られることもある。
        </li>
        <li>
          <strong>トウモロコシ・スイートコーン</strong>: 収穫期に集中的に食べられる被害が各地で報告されている。
        </li>
        <li>
          <strong>養蜂</strong>: 蜜のたまった巣箱が狙われ、壊される。
        </li>
        <li>
          <strong>畜産</strong>: 北海道東部では、2019〜2023 年にヒグマ 1 頭が放牧牛を次々に襲った例もある。
        </li>
      </ul>
      <p>
        農家側のコストは、統計に表れる収穫物の損失だけではありません。
        <strong>電気柵の設置・維持費、見回りの労力、心理的な負担</strong>も加わります。
      </p>

      <h2 id="tourism">観光業への影響</h2>
      <p>
        観光地でクマ出没が報じられると、予約キャンセルや客足の減少につながることがあります。
        全国的な損失額の統計はありませんが、次のような影響が起こり得ます。
      </p>
      <ul>
        <li>
          <strong>登山道・施設の閉鎖</strong>: 山小屋・登山ガイド・ロープウェイ・周辺宿泊施設の売上に響く
        </li>
        <li>
          <strong>キャンプ場・イベントの予約キャンセルや中止</strong>
        </li>
        <li>
          <strong>イメージの悪化</strong>: 「○○はクマが出る」という印象が長く残ることも
        </li>
        <li>
          <strong>農村観光 (グリーンツーリズム) への影響</strong>: 体験型・果樹園・農家民宿への波及
        </li>
      </ul>
      <p>
        適切な情報発信と対策の見える化によって、過剰な忌避を抑えることも大切だと考えられます。
      </p>

      <h2 id="municipal">自治体財政への影響</h2>
      <p>
        市町村や都道府県では、クマ対策に次のような費目で支出が発生します。
      </p>
      <ul>
        <li>
          <strong>駆除・捕獲委託費</strong>: 猟友会への委託料、わなの設置・撤去、麻酔処置等
        </li>
        <li>
          <strong>電気柵設置補助</strong>: 農家への補助 (補助率・上限は自治体による)
        </li>
        <li>
          <strong>追い払い・パトロール人件費</strong>: 専従の鳥獣対策員、ICT 監視機器の保守
        </li>
        <li>
          <strong>人身被害見舞金</strong>: 制度がある自治体のみ (例: 秋田県)。金額も自治体による
        </li>
        <li>
          <strong>啓発・看板・広報</strong>: 防災無線整備、啓発チラシ・看板設置
        </li>
      </ul>
      <p>
        出没の多い地域の自治体では、こうした費目でクマ対策の予算が組まれています。
        2024 年 4 月の「指定管理鳥獣」化に伴って国の交付金の対象となり、支援は拡充されつつありますが、
        自治体の負担がなくなるわけではありません。
      </p>

      <h2 id="personal">個人・家庭への波及</h2>
      <p>
        個人の家計レベルでも、影響は表面化しています。
      </p>
      <ul>
        <li>
          家庭菜園・果樹の自衛コスト (電気柵・ネットの購入や維持)
        </li>
        <li>
          通学路の安全確保 (臨時のスクールバス運行など): 時間・費用の負担
        </li>
        <li>
          地域コミュニティ活動・登山サークルの自粛
        </li>
        <li>
          人身被害遺族・後遺症のある被害者の長期的経済負担
        </li>
      </ul>

      <h2 id="long-term">長期的な構造変化</h2>
      <p>
        クマ被害の経済損失は、単年度の被害額だけでは捉えきれません。
        中長期で次のような構造変化を加速させています。
      </p>
      <ul>
        <li>
          <strong>農地の放棄・耕作放棄</strong>: 高齢化と被害が重なり離農を促すおそれ。
          人の手が入らない土地が広がると、クマが人里に近づきやすくなるという悪循環が指摘されている
        </li>
        <li>
          <strong>山間部の暮らしへの影響</strong>: 通学・外出・農作業の制約が、住み続けることの負担になる
        </li>
        <li>
          <strong>地域経済への影響</strong>: 観光・農業・林業が同時に打撃を受けるおそれ
        </li>
      </ul>
      <h3>暮らしの中でできること</h3>
      <p>
        被害額に表れない負担が大きいからこそ、費用の小さい予防から始めることが役に立ちます。
      </p>
      <ul>
        <li>
          <strong>誘引物をなくす</strong>: 収穫しない果樹の実や生ゴミを放置しない。費用はほとんどかからない
        </li>
        <li>
          <strong>補助制度を確かめる</strong>: 電気柵などの購入を補助している市町村がある。設置前に役場へ確認する
        </li>
        <li>
          <strong>地域でまとまって取り組む</strong>: 対策していない畑や家が 1 か所でもあると、そこにクマが引き寄せられやすい
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "クマ被害額の統計はどこで見られる？",
            a: "農林水産省「野生鳥獣による農作物被害状況」(都道府県別・獣種別)、環境省「クマ類による人身被害について」(月次速報) が一次資料。各都道府県の鳥獣保護課サイトもチェック。",
            aText: "農林水産省「野生鳥獣による農作物被害状況」(都道府県別・獣種別)、環境省「クマ類による人身被害について」(月次速報) が一次資料。各都道府県の鳥獣保護課サイトもチェック。",
          },
          {
            q: "海外 (北米) と比較して日本のクマ被害コストは大きい？",
            a: "統計の取り方が国ごとに異なり、経済コストを同じ基準で比べた資料は見当たりません。日本では 2025 年度に 238 人 (うち死亡 13 人、速報値) がクマによる人身被害に遭っています。",
            aText: "統計の取り方が国ごとに異なり、経済コストを同じ基準で比べた資料は見当たりません。日本では 2025 年度に 238 人 (うち死亡 13 人、速報値) がクマによる人身被害に遭っています。",
          },
          {
            q: "保険会社・損保業界はどう対応している？",
            a: "傷害保険・山岳保険・農業保険 (収入保険や園芸施設共済など) で補償される場合がありますが、契約内容によって異なります。詳しくは「クマ被害は保険でカバーされる？」を参照。",
            aText: "傷害保険・山岳保険・農業保険 (収入保険や園芸施設共済など) で補償される場合がありますが、契約内容によって異なります。詳しくは「クマ被害は保険でカバーされる？」を参照。",
          },
          {
            q: "クマ対策投資の費用対効果 (B/C) は？",
            a: "電気柵は正しく設置・維持すれば農作物被害を減らす効果が期待できる一方、ICT 検知や追い払いの効果は地域の条件によって異なります。全国共通の費用対効果の数字はなく、誘引物の除去・電気柵・見回りなど複数の対策の組み合わせが推奨されています。",
            aText: "電気柵は正しく設置・維持すれば農作物被害を減らす効果が期待できる一方、ICT 検知や追い払いの効果は地域の条件によって異なります。全国共通の費用対効果の数字はなく、誘引物の除去・電気柵・見回りなど複数の対策の組み合わせが推奨されています。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：果樹・養蜂・畜産の被害例と家庭の対策費などを公的資料で確認できる内容に改め、裏付けのない金額や断定を削りました。</p>

      <p className="mt-6">
        <strong>関連リンク:</strong>{" "}
        <Link href="/articles/electric-fence">電気柵の効果と補助金</Link> /{" "}
        <Link href="/articles/culling-debate">クマの駆除・賛否・倫理</Link> /{" "}
        <Link href="/articles/why-increasing">なぜクマ出没が増えているのか</Link>
      </p>
    </ArticleShell>
  );
}
