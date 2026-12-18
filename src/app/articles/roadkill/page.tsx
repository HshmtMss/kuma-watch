import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, Callout, StatCallout, References } from "@/components/ArticleCards";
import { BarChart, DataTable, MonthCalendar, Steps } from "@/components/ArticleFigures";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("roadkill")!;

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
            動物が車にひかれる事故は、国が管理する国道だけで<strong>年間約 7 万件</strong>。希少な動物も含まれます。
          </>,
          <>
            <strong>夜間・早朝と、動物注意の標識がある区間では減速</strong>。動物を見つけたら、急ハンドルより減速です。
          </>,
          <>
            ひいてしまったら<strong>安全を確保して警察へ</strong>。道路上の死体は<strong>道路緊急ダイヤル #9910</strong>へ。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "what", title: "どんな動物が事故に遭っているか" },
          { id: "rare", title: "希少な動物も事故に遭っている" },
          { id: "when", title: "事故が多い時期と時間" },
          { id: "drivers", title: "運転するときに気をつけること" },
          { id: "if-hit", title: "はねてしまったら・見つけたら" },
          { id: "road", title: "道路側の工夫" },
          { id: "faq", title: "よくある質問" },
          { id: "references", title: "参考文献" },
        ]}
      />

      <h2 id="what">どんな動物が事故に遭っているか</h2>
      <p>
        道路で動物が車にひかれる事故を「ロードキル」と呼びます。
        国土交通省によると、国が直接管理する国道（直轄国道）だけで、2022 年度に約 7 万件起きました。
        対策は進められていますが、件数は横ばいが続いています。
      </p>
      <StatCallout
        label="直轄国道で起きたロードキル（2022 年度）"
        value="約 7 万件"
        tone="stone"
        note="都道府県道・市町村道などは含まない数字です（国土交通省）。"
      />

      <BarChart
        title="直轄国道のロードキル 動物別の割合"
        unit="%"
        data={[
          { label: "犬・猫", value: 29 },
          { label: "タヌキ", value: 28 },
          { label: "鳥類", value: 11 },
          { label: "シカ", value: 8 },
          { label: "キツネ", value: 3 },
          { label: "イノシシ", value: 1 },
          { label: "分類不明", value: 1 },
          { label: "その他", value: 20 },
        ]}
        caption="直轄国道のみの集計です。都道府県道・市町村道は含みません。"
        source="国土交通省「道路分野のネイチャーポジティブ 今後の方向性」（2025 年 2 月）"
      />

      <p>
        高速道路でも同じ年度に約 5.1 万件あり、タヌキ・キツネ・犬・猫などの中型の動物が約半分を占めています。
        シカやクマ、イノシシのような大きな動物は件数こそ少ないものの、車の損傷や乗っている人のけがにつながりやすい事故です。
        クマとの衝突は<Link href="/articles/vehicle-collision">クマと車の衝突</Link>にまとめています。
      </p>

      <h2 id="rare">希少な動物も事故に遭っている</h2>
      <p>
        もともと数が少ない動物にとって、交通事故の 1 件 1 件は重い意味を持ちます。
        国や自治体が数字を公表している例を、表にまとめました。
      </p>

      <DataTable
        title="ロードキルが問題になっている希少な動物"
        head={["動物", "場所", "公表されている数字"]}
        rows={[
          [
            "ツシマヤマネコ",
            "長崎県対馬",
            "1992 年以降の交通事故 133 件、うち 122 頭が死亡（2022 年 3 月 31 日現在）。対馬の北側の島（上島）に定住する大人の個体は、2010 年代後半の調査をもとに約 90〜100 頭と推定",
          ],
          [
            "アマミノクロウサギ",
            "奄美大島・徳之島",
            "2025 年に見つかった死体 284 匹のうち、交通事故によるものが 185 匹（救護後に死んだ個体を含む）",
          ],
          ["ヤンバルクイナ", "沖縄島北部", "交通事故が年間約 30 件"],
        ]}
        source={
          <>
            ツシマヤマネコ保護増殖事業実施方針（2022 年度改定版）、共同通信（2026 年 5 月、環境省の調査）、国土交通省「道路分野のネイチャーポジティブ 今後の方向性」
          </>
        }
      />

      <p>
        ツシマヤマネコは、国の法律で特に守られている「国内希少野生動植物種」です。
        保護増殖事業の実施方針は、交通事故を数が減った主な原因の 1 つに挙げています。
      </p>
      <p>
        アマミノクロウサギの死体が増えた背景として、環境省の現地事務所は、数が増えて生息する範囲が広がったことなどを挙げています。
        数が回復してきたからこそ、道路に出てくる機会も増えているのです。
        保護の成果を守るうえでも、ロードキルを減らすことは大切です。
        日本の希少な動物については<Link href="/articles/endangered-species-japan">日本の絶滅危惧種</Link>でも紹介しています。
      </p>

      <h2 id="when">事故が多い時期と時間</h2>
      <p>
        事故が多い時期は、動物の暮らしの節目と重なります。
        国や環境省が公表している地域ごとの例を並べました。
      </p>

      <MonthCalendar
        title="事故が増える時期の例（地域ごとの公表例）"
        rows={[
          { label: "エゾシカ（北海道苫小牧市・国道 36 号）", months: [10], tone: "amber" },
          { label: "ツシマヤマネコ（長崎県対馬）", months: [9, 10, 11, 12], tone: "red" },
          { label: "ヤンバルクイナ（沖縄県国頭村・国道 58 号）", months: [5], tone: "emerald" },
          { label: "ケナガネズミ（沖縄県国頭村・国道 58 号）", months: [10], tone: "blue" },
        ]}
        caption="全国共通の傾向ではなく、それぞれの地域で公表された例です。時間帯は、エゾシカが早朝と夜間、ヤンバルクイナが早朝、ケナガネズミが早朝と夜間です。"
        source="国土交通省 報道発表（2025 年 10 月 10 日）、ツシマヤマネコ保護増殖事業実施方針（2022 年度改定版）"
      />

      <p>
        ツシマヤマネコは、子育てを終えた若い個体が親元を離れる時期と、オスが繁殖相手を求めて動き回る時期が秋から冬に重なります。
        どの地域でも、<strong>暗い時間帯</strong>と、<strong>若い動物や繁殖期の動物が動き回る季節</strong>に注意が必要です。
        標識や道路情報板の呼びかけにも目を向けてください。
      </p>

      <h2 id="drivers">運転するときに気をつけること</h2>
      <ul>
        <li>
          <strong>「動物が飛び出すおそれあり」の標識がある区間では速度を落とす</strong>:
          黄色いひし形の警戒標識で、シカやタヌキなど、その地域で道路に出てきやすい動物の絵が描かれています。
        </li>
        <li>
          <strong>夕方から早朝は特に慎重に</strong>:
          対向車や前の車がいないときは、状況に応じてハイビーム（上向きライト）を使うと早く気づけます。
        </li>
        <li>
          <strong>1 頭見たら、近くにほかの個体もいると考える</strong>:
          シカなどは複数で行動することがあります。
        </li>
        <li>
          <strong>見つけたら、急ハンドルより減速</strong>:
          JAF は、動物と遭遇したら減速し、急ハンドルを避けるよう呼びかけています。
          とっさのハンドル操作は、対向車や路肩への事故につながります。
        </li>
        <li>
          <strong>道路わきに食べ物を捨てない</strong>:
          捨てた食べ物が動物を道路に引き寄せることがあります（
          <Link href="/articles/wildlife-feeding">野生動物にエサをあげないで</Link>）。
        </li>
      </ul>
      <Callout label="3 つの運転" tone="amber">
        鹿児島県のアマミノクロウサギ交通事故防止キャンペーンは、
        「減速運転」「ハイビーム運転」、そして道路に動物がいるかもしれないと意識する「かもしれない運転」の 3 つを呼びかけています。
        どの地域でも通じる考え方です。
      </Callout>

      <h2 id="if-hit">はねてしまったら・見つけたら</h2>
      <Steps
        title="動物をはねてしまったら"
        steps={[
          {
            title: "安全な場所に止まり、後続車に知らせる",
            body: "ハザードランプをつけ、必要なら停止表示器材を置きます。高速道路で車外に出るときは、ガードレールの外など安全な場所に避難します。",
          },
          {
            title: "警察に届け出る",
            body: "野生動物との衝突は物損事故として扱われます。車両保険を使うには事故の証明が必要です。",
          },
          {
            title: "動物には素手で触らない",
            body: "おびえて、かんだり暴れたりすることがあります。ダニや病原体を持っていることもあります。",
          },
          {
            title: "保険会社に連絡する",
            body: "補償の範囲は契約内容によって違います。",
          },
        ]}
        caption="大きな動物とぶつかったときは、車が動いても、ライトやラジエーターなどが壊れていることがあります。無理に走り続けず、点検を受けてください。"
        source="JAF「野生動物と遭遇、衝突したら」"
      />

      <DataTable
        title="こんなときの連絡先"
        head={["こんなとき", "連絡先"]}
        rows={[
          ["人がけがをした交通事故", "110 番"],
          ["動物をはねた", "警察へ届け出る。あわせて保険会社へ"],
          [
            "道路上に動物の死体がある",
            "道路緊急ダイヤル #9910（24 時間受付。LINE でも通報できます）",
          ],
          ["けがをした野生動物を見つけた", "都道府県・市町村の鳥獣担当の窓口"],
          [
            "対馬でツシマヤマネコの事故を見つけた",
            "環境省 対馬野生生物保護センター（0920-84-5577）",
          ],
          ["庭や田畑など、道路以外で死体を見つけた", "市町村の窓口"],
        ]}
        source="国土交通省 報道発表（2024 年 3 月 22 日）、JAF、環境省 対馬野生生物保護センター"
      />

      <h3>#9910 で通報するときは</h3>
      <p>
        国土交通省の<strong>道路緊急ダイヤル #9910</strong>は、道路の穴や落下物などの異状を 24 時間受け付けています。
        LINE からも通報でき、通報の種類に「動物の死骸」があります。
        LINE の通報は、高速道路・国道・都道府県道・市町村道など全国の道路が対象で、私道などは対象外です。
        都道府県などが管理する道路では、夜間や土日・祝日はすぐに対応できない場合があります。
      </p>
      <ul>
        <li>運転中は電話やスマホを操作しない。安全な場所に止めてから、または同乗者が連絡する</li>
        <li>道路名、進行方向、近くの目印やキロポスト（距離標）を伝えると、場所が特定しやすい</li>
      </ul>
      <p>
        死体がそのままだと、後続車がよけようとして事故が起きたり、死体を食べに来た別の動物がまたひかれたりします。
        片づけるときは素手で触らず、高速道路では車から降りずに通報にとどめてください。
      </p>
      <p>
        けがをした野生動物は、自分で持ち帰って飼うことはできません。
        対応のしかたは<Link href="/articles/injured-wildlife">けがをした野生動物を見つけたら</Link>をご覧ください。
        対馬野生生物保護センターは、けがをしたツシマヤマネコの保護や、死んだ個体の検査を行っています。
      </p>

      <h2 id="road">道路側の工夫</h2>
      <p>道路をつくる側も、動物の通り道を残す工夫をしています。国土交通省の資料から例を挙げます。</p>
      <ul>
        <li>
          <strong>道路の下の通り道</strong>:
          国道 236 号（北海道）では、道路の下に箱形のトンネル（ボックスカルバート）を設け、リスやモモンガが通れるよう中に木の足場を付けています。
        </li>
        <li>
          <strong>道路の上を渡る橋</strong>:
          国道 4 号（盛岡北道路）では、ニホンリスが道路の上を渡れる施設（アニマルパスウェイ）を設けています。
        </li>
        <li>
          <strong>トンネルの上を林にする</strong>:
          圏央道では、切り通しにする予定だった場所をトンネルに変え、上に木を植えました。タヌキやアナグマなどが利用しています。
        </li>
      </ul>
      <p>
        さらに国土交通省は 2025 年度から、事故の場所・時期・時間帯のデータを分析する「データ駆動型ロードキル対策」を始め、2026 年度から全国に広げるとしています。
        事故が多い場所と時間をドライバーに知らせ、手前で減速してもらうための工夫です。
        出没の記録を地図にして傾向を読み取る考え方は、クマの出没情報の活用とも共通しています（
        <Link href="/articles/wildlife-data-science">野生動物対策とデータサイエンス</Link>）。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "タヌキなど小さな動物をひいた場合も、警察に届け出る必要がありますか?",
            a: (
              <>
                動物との衝突は物損事故として扱われるため、届け出るのが基本です。
                車が傷ついて保険を使う場合は、事故の証明が必要になります。
                迷ったときは警察に相談してください。
              </>
            ),
            aText:
              "動物との衝突は物損事故として扱われるため、届け出るのが基本です。車が傷ついて保険を使う場合は事故の証明が必要になります。迷ったときは警察に相談してください。",
          },
          {
            q: "ロードキルの起きやすい場所は調べられますか?",
            a: (
              <>
                国土交通省は、地方整備局などが持つロードキルの情報をまとめたデータベースを、
                道路データのプラットフォーム「xROAD」で公開しています。
                身近な場所では、「動物が飛び出すおそれあり」の標識が目安になります。
              </>
            ),
            aText:
              "国土交通省は、地方整備局などが持つロードキルの情報をまとめたデータベースを道路データのプラットフォーム「xROAD」で公開しています。身近な場所では「動物が飛び出すおそれあり」の標識が目安になります。",
          },
        ]}
      />

      <h2 id="references">参考文献</h2>
      <References
        items={[
          {
            title: "データ駆動型ロードキル対策を全国展開へ",
            citation: "国土交通省 道路局 報道発表（2026 年 5 月 22 日）",
            href: "https://www.mlit.go.jp/report/press/content/002002892.pdf",
          },
          {
            title: "道路分野のネイチャーポジティブ 今後の方向性",
            citation: "国土交通省 道路局 環境安全・防災課（2025 年 2 月）。ロードキルの件数・内訳、動物用通路の事例",
            href: "https://www.mlit.go.jp/policy/shingikai/content/001864551.pdf",
          },
          {
            title: "データ駆動型ロードキル対策を本格的に開始します！",
            citation: "国土交通省 道路局 報道発表（2025 年 10 月 10 日）。エゾシカ・ヤンバルクイナ・ケナガネズミの多発時期",
            href: "https://www.mlit.go.jp/report/press/content/001964675.pdf",
          },
          {
            title: "ツシマヤマネコ保護増殖事業実施方針（令和 4 年度改定版）",
            citation: "ツシマヤマネコ保護増殖連絡協議会（2022 年 6 月）",
            href: "https://kyushu.env.go.jp/content/000117932.pdf",
          },
          {
            title: "対馬野生生物保護センター",
            citation: "環境省",
            href: "https://www.env.go.jp/nature/kisho/wildlifecenter/tsushima.html",
          },
          {
            title: "クロウサギの死骸過去最多 25年奄美、環境省調査",
            citation: "共同通信（熊本日日新聞掲載、2026 年 5 月 13 日）",
            href: "https://kumanichi.com/articles/1990638",
          },
          {
            title: "令和8年度アマミノクロウサギ交通事故防止キャンペーンについて",
            citation: "鹿児島県",
            href: "https://www.pref.kagoshima.jp/ad04/kurashi-kankyo/kankyo/amami/amakuro_26jikoboshi.html",
          },
          {
            title: "日本全国の道路異状の通報が LINE アプリから可能となります",
            citation: "国土交通省 道路局 報道発表（2024 年 3 月 22 日）。道路緊急ダイヤル #9910",
            href: "https://www.mlit.go.jp/report/press/content/001731133.pdf",
          },
          {
            title: "野生動物と遭遇、衝突したら",
            citation: "JAF クルマ何でも質問箱（2023 年 10 月現在の情報）",
            href: "https://jaf.or.jp/common/kuruma-qa/category-trouble/subcategory-support/faq260",
          },
          {
            title: "警戒標識",
            citation: "京都府（214 の 2「動物が飛び出すおそれあり」）",
            href: "https://www.pref.kyoto.jp/doroke/hyo-2.html",
          },
        ]}
      />
    </ArticleShell>
  );
}
