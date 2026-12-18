import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, StatCallout, References } from "@/components/ArticleCards";
import { BarChart, DataTable, DoDont, Steps } from "@/components/ArticleFigures";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("sfts-ticks")!;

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
            SFTS は主にマダニに刺されてうつる感染症です。患者は増えていて、<strong>西日本だけの病気ではなくなっています</strong>。
          </>,
          <>
            予防の基本は<strong>肌を出さない服装・虫よけ・帰宅後のチェック</strong>の 3 つ。
          </>,
          <>
            刺されたら<strong>自分で引き抜かず、皮膚科などへ</strong>。
            数週間のうちに熱が出たら、刺されたことを伝えて受診しましょう。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "what", title: "SFTS はどんな病気か" },
          { id: "now", title: "患者は増えている — 西日本だけの病気ではない" },
          { id: "wildlife", title: "野生動物が多い場所ではマダニも多い" },
          { id: "pets", title: "ネコ・イヌからうつることもある" },
          { id: "prevent", title: "予防と、刺されたときの対応" },
          { id: "others", title: "ほかのダニの病気" },
          { id: "faq", title: "よくある質問" },
          { id: "references", title: "参考資料" },
        ]}
      />

      <h2 id="what">SFTS はどんな病気か</h2>
      <p>
        SFTS（重症熱性血小板減少症候群）は、SFTS ウイルスによる感染症です。
        2011 年に中国で初めて報告され、日本では 2013 年 1 月に最初の患者が確認されました。
      </p>
      <p>
        主な感染経路は、<strong>ウイルスを持つマダニに刺されること</strong>です。
        感染した動物や患者の血液・体液に触れてうつることもあります。
        蚊などマダニ以外の虫からはうつらないとされ、動物の肉や乳を食べてうつった例も報告されていません。
      </p>
      <ul>
        <li>
          <strong>症状</strong>：刺されてから 6 日〜2 週間ほどで、発熱と、食欲低下・吐き気・下痢・腹痛などが出ます。
          重くなると意識障害や出血が起き、亡くなることもあります。
        </li>
        <li>
          <strong>重さ</strong>：国内の患者の致命率（亡くなった人の割合）は 27% とされています。
          患者は高齢の方に多い傾向があります。
        </li>
        <li>
          <strong>治療</strong>：2024 年 6 月に抗ウイルス薬（ファビピラビル）が国内で承認されました。
          承認されたワクチンはありません。
        </li>
      </ul>

      <h2 id="now">患者は増えている — 西日本だけの病気ではない</h2>
      <StatCallout
        label="2025 年に発病した SFTS の届出"
        value="192 例"
        note="国立健康危機管理研究機構（JIHS）の集計（2026 年 10 月 31 日現在）。届出が始まって以降で最も多い年です。"
        tone="amber"
      />
      <p>
        JIHS の集計では、発病した年ごとの届出は 2021 年が 111 例、2023 年が 134 例でした。
        2026 年も 10 月末までに 161 例が届け出られています。
        届出の集計が始まった 2013 年 3 月からの累計は 1,413 例。
        届出時の年齢の中央値は 75 歳で、患者の多くは 60 歳以上です。
      </p>
      <p>
        これまで患者は<strong>西日本に多い</strong>病気でした。
        しかし 2025 年には関東や北海道でも患者が報告されています。
        感染した動物も東日本で報告が増えており、「患者が出ていない地域だから大丈夫」とは言えなくなっています。
      </p>
      <p>
        マダニが活発な<strong>春から秋</strong>がとくに注意の時期です。
        ただし冬に発病した例もあるので、季節だけで油断しないことが大切です。
      </p>

      <h2 id="wildlife">野生動物が多い場所ではマダニも多い</h2>
      <p>
        マダニは草むらや藪で動物が通るのを待ち、取りついて血を吸います。
        シカ・イノシシ・タヌキ・アライグマなどの野生動物は、マダニの「運び手」になります。
      </p>
      <p>
        森林総合研究所などの研究グループの報告（2024 年）では、
        <strong>シカが多い場所ほどマダニも多い</strong>ことがわかりました。
        一方、ウイルスを体の中で増やすのはシカよりもアライグマなどだと考えられています。
        山から里へ、動物から動物へとマダニが受け渡されて人に近づく可能性があり、
        特定の 1 種だけでなく地域の生態系全体を見た対策が必要だとしています（さらに検討が必要とも述べています）。
      </p>

      <BarChart
        title="SFTS ウイルスの抗体を持っていた野生動物の割合（福岡県 令和 5・6 年度）"
        unit="%"
        data={[
          { label: "シカ", value: 40.5 },
          { label: "アライグマ", value: 32.4 },
          { label: "イノシシ", value: 21.3 },
        ]}
        max={50}
        caption="抗体は「過去に感染したことがある」しるしで、いまウイルスを持っているという意味ではありません。福岡県は、抗体を持つ動物がいま感染している可能性は極めて少ないとしています。"
        source="福岡県「野生動物における重症熱性血小板減少症候群（SFTS）ウイルス抗体保有状況調査結果（令和5・6年度）について」"
      />
      <p>
        ウイルスが野生動物の間で広く回っていることがうかがえます。
        畑や庭に野生動物を寄せない工夫（<Link href="/articles/wildlife-damage-basics">獣害対策の基本</Link>）は、
        作物を守るだけでなく、暮らしの近くにマダニが持ち込まれる機会を減らすことにもつながると考えられます。
      </p>
      <p>
        SFTS は、人・動物・環境の健康をひとつながりで考える「ワンヘルス」の考え方がよく当てはまる病気です。
        野生動物を「病気を運ぶ敵」とみなすのではなく、餌付けをしない、弱った動物に素手で触れないといった
        すみ分けの基本が、人と動物の両方を守ります
        （<Link href="/articles/wildlife-feeding">野生動物への餌やり</Link>、
        <Link href="/articles/injured-wildlife">けがをした野生動物を見つけたら</Link>）。
      </p>

      <h2 id="pets">ネコ・イヌからうつることもある</h2>
      <p>
        ネコやイヌも SFTS にかかります。発症した動物の血液・唾液・吐いたものなどにはウイルスが含まれることがあり、
        <strong>具合の悪いネコに咬まれた人が発症した例</strong>も報告されています。
      </p>
      <p>
        一方で、発症していないペットや、外に出ない室内飼いのペットからうつった例は報告されていません。
        むやみに怖がる必要はありませんが、次の点に気をつけてください。
      </p>

      <DoDont
        title="ペットと SFTS、すること・しないこと"
        dontTitle="しないこと"
        dos={[
          "散歩のあとは、体にマダニがついていないか確認する",
          "マダニの予防薬は、かかりつけの獣医師に相談して使う",
          "急に元気がない・食べないときは早めに受診する（連れて行くときは手袋とマスク）",
          "触ったあとは手を洗う",
        ]}
        donts={[
          "ペットについたマダニを無理に引き抜く（動物病院で取ってもらう）",
          "口移しで食べ物を与える、同じ布団で寝る",
          "弱った野良ネコや、野生動物・その死体に素手で触る",
        ]}
        source="厚生労働省「重症熱性血小板減少症候群（SFTS）に関するQ&A（第9版）」"
      />
      <p>
        動物の体液に触れる仕事では、手袋などの防護が欠かせません。
        犬の散歩と野生動物の関わりは<Link href="/articles/bear-and-dogs">クマと犬</Link>でも紹介しています。
      </p>

      <h2 id="prevent">予防と、刺されたときの対応</h2>
      <p>
        マダニに出会いやすいのは、<Link href="/articles/wild-vegetables">山菜採り</Link>・
        <Link href="/articles/mushroom-picking">きのこ狩り</Link>・
        <Link href="/articles/forest-work">山仕事</Link>・
        <Link href="/articles/camping">キャンプ</Link>、
        それに畑仕事や庭の草むしりです。身近な場所でも油断しないでください。
      </p>

      <Steps
        title="マダニから身を守る流れ"
        steps={[
          {
            title: "出かける前",
            body: "長袖・長ズボン・帽子・手袋・首にタオル。シャツの裾はズボンに、ズボンの裾は靴下や長靴に入れます。マダニを見つけやすい明るい色の服がおすすめです。",
          },
          {
            title: "外で",
            body: "ディートやイカリジンを含む虫よけを、補助として使います。製品に書かれた使用年齢や回数を守りましょう。",
          },
          {
            title: "帰ったら",
            body: "早めに入浴し、首・耳の周り・わきの下・足の付け根・手首・ひざの裏を確認します。背中や耳の後ろは、家族で見合いましょう。",
          },
          {
            title: "刺されていたら",
            body: "自分で引き抜かず、皮膚科などで取ってもらいます。",
          },
          {
            title: "その後の数週間",
            body: "熱・だるさ・吐き気・下痢があれば早めに受診し、「マダニに刺された」「山や草むらに入った」ことを伝えます。",
          },
        ]}
        source="厚生労働省「重症熱性血小板減少症候群（SFTS）に関するQ&A（第9版）」「ダニ媒介感染症」"
      />
      <p>
        マダニは口を皮膚にしっかり差し込んで血を吸います。
        無理に引っぱると、口の一部が皮膚に残ったり、マダニの体液が体に入りやすくなったりするおそれがあります。
        刺されても痛みやかゆみに気づかないことが多いので、<strong>帰宅後に体を見る習慣</strong>が大切です。
        刺された覚えがなくても、山や畑に出かけたあとに熱が出たら、そのことを医師に伝えてください。
      </p>

      <h2 id="others">ほかのダニの病気</h2>
      <p>
        ダニがうつす病気は SFTS だけではありません。
        日本紅斑熱とつつが虫病はリケッチアの仲間の細菌による病気で、
        <strong>早めに適切な抗菌薬で治療することが大切</strong>です。
        予防の方法は SFTS と同じです。
      </p>

      <DataTable
        title="ダニがうつす主な病気"
        head={["病気", "原因", "うつすダニ", "潜伏期間", "主なサイン", "治療"]}
        rows={[
          ["SFTS", "ウイルス", "マダニ", "6 日〜2 週間", "発熱・吐き気・下痢など", "抗ウイルス薬（2024 年 6 月承認）"],
          ["日本紅斑熱", "細菌（リケッチア・ジャポニカ）", "マダニ", "2〜8 日", "発熱・発疹・刺し口", "抗菌薬"],
          ["つつが虫病", "リケッチアの仲間の細菌", "ツツガムシの幼虫", "5〜14 日", "高熱・刺し口・発疹", "抗菌薬"],
        ]}
        caption="つつが虫病は、関東〜九州では秋〜初冬、東北・北陸では春〜初夏にも多くみられます。"
        source="国立健康危機管理研究機構（JIHS）「重症熱性血小板減少症候群（SFTS）」「つつが虫病」、厚生労働省「日本紅斑熱」"
      />
      <p>
        クマに関わる感染症は<Link href="/articles/bear-zoonosis">クマと人獣共通感染症</Link>で解説しています。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "マダニに刺されたら、必ず SFTS になりますか？",
            a: (
              <>
                いいえ。ウイルスを持つマダニの割合は、0〜数% 程度とされています。
                ただし見た目では区別できないので、刺されたら医療機関で取ってもらい、数週間は体調の変化に気をつけてください。
              </>
            ),
            aText:
              "いいえ。ウイルスを持つマダニの割合は0〜数%程度とされます。ただし見た目では区別できないので、刺されたら医療機関で取ってもらい、数週間は体調の変化に気をつけてください。",
          },
          {
            q: "家庭用のピンセットで取ってもいいですか？",
            a: (
              <>
                おすすめしません。口の一部が皮膚に残ったりするおそれがあります。
                皮膚科などの医療機関で取ってもらってください。
              </>
            ),
            aText:
              "おすすめしません。マダニの口の一部が皮膚に残ったりするおそれがあります。皮膚科などの医療機関で取ってもらってください。",
          },
          {
            q: "冬なら心配いりませんか？",
            a: (
              <>
                マダニが活発なのは春から秋ですが、冬に発病した例もあります。
                つつが虫病は地域によって春〜初夏にも多くみられます。
                季節を問わず、山や草むらに入るときは服装と帰宅後のチェックを続けてください。
              </>
            ),
            aText:
              "マダニが活発なのは春から秋ですが、冬に発病した例もあります。季節を問わず、山や草むらに入るときは服装と帰宅後のチェックを続けてください。",
          },
          {
            q: "庭の草むしりでも刺されますか？",
            a: (
              <>
                刺されることはあります。マダニは草むらや藪に多く、野生動物が出入りする庭や畑のまわりにもいることがあります。
                長袖・手袋・長靴で作業し、終わったら体を確認しましょう。
              </>
            ),
            aText:
              "刺されることはあります。マダニは草むらや藪に多く、野生動物が出入りする庭や畑のまわりにもいます。長袖・手袋・長靴で作業し、終わったら体を確認しましょう。",
          },
        ]}
      />

      <h2 id="references">参考資料</h2>
      <References
        items={[
          {
            title: "感染症発生動向調査で届出られたSFTS症例の概要（2026年10月31日現在）",
            citation: "国立健康危機管理研究機構（JIHS）。発病年別の届出数、累計届出数、年齢",
            href: "https://id-info.jihs.go.jp/surveillance/idss/target-diseases/sfts/201303-202501/20261031_SFTS.pdf",
          },
          {
            title: "重症熱性血小板減少症候群（SFTS）",
            citation: "国立健康危機管理研究機構（JIHS）感染症情報提供サイト（概要・感染経路・潜伏期間）",
            href: "https://id-info.jihs.go.jp/diseases/sa/sfts/index.html",
          },
          {
            title: "重症熱性血小板減少症候群（SFTS）に関するQ&A（第9版）",
            citation: "厚生労働省（2026年10月7日作成）。感染経路、致命率、治療、マダニの保有率、予防、ペットの注意",
            href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou19/sfts_qa.html",
          },
          {
            title: "ダニ媒介感染症",
            citation: "厚生労働省",
            href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000164495.html",
          },
          {
            title: "日本紅斑熱",
            citation: "厚生労働省（病原体、潜伏期間、治療、マダニに刺されたときの対応）",
            href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000169522_00001.html",
          },
          {
            title: "つつが虫病（詳細版）",
            citation: "国立健康危機管理研究機構（JIHS）感染症情報提供サイト",
            href: "https://id-info.jihs.go.jp/infectious-diseases/tsutsugamushi-disease/detail/index.html",
          },
          {
            title: "動物リレーモデルに基づく野生動物由来感染症拡大予測（研究成果報告書）",
            citation: "岡部貴美子（森林総合研究所）ほか。科学研究費助成事業 20H00652、2024年5月",
            href: "https://kaken.nii.ac.jp/en/file/KAKENHI-PROJECT-20H00652/20H00652seika.pdf",
          },
          {
            title: "野生動物における重症熱性血小板減少症候群（SFTS）ウイルス抗体保有状況調査結果（令和5・6年度）について",
            citation: "福岡県",
            href: "https://www.pref.fukuoka.lg.jp/contents/yaseisfts01.html",
          },
        ]}
      />
    </ArticleShell>
  );
}
