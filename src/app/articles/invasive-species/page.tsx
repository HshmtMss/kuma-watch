import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, Callout, References } from "@/components/ArticleCards";
import {
  BarChart,
  DataTable,
  DecisionFlow,
  DoDont,
  Steps,
} from "@/components/ArticleFigures";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("invasive-species")!;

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

const SRC_AMAMI = (
  <a href="https://www.env.go.jp/press/press_03661.html" target="_blank" rel="noopener noreferrer">
    環境省 報道発表(2024 年 9 月 3 日)
  </a>
);

export default function Page() {
  return (
    <ArticleShell meta={meta}>
      <KeyPoints
        label="この記事のポイント"
        items={[
          <>
            外来種とは、<strong>人の活動によって</strong>本来いなかった場所に入ってきた生き物のこと。国内の生き物も含まれます。
          </>,
          <>
            合言葉は<strong>「入れない・捨てない・拡げない」</strong>。ミドリガメやアメリカザリガニを野外に放すのは、善意でも法律違反です。
          </>,
          <>
            奄美大島では、25 年にわたる取り組みで<strong>マングースの根絶</strong>が宣言されました。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "what", title: "外来種とは — 「人が運んだかどうか」がポイント" },
          { id: "law", title: "法律で決まっていること" },
          { id: "raccoon", title: "身近な例: アライグマ" },
          { id: "amami", title: "奄美大島のマングース根絶 — 25 年かかった取り組み" },
          { id: "three", title: "入れない・捨てない・拡げない" },
          { id: "found", title: "見つけたとき・飼えなくなったとき" },
          { id: "faq", title: "よくある質問" },
          { id: "references", title: "参考文献" },
        ]}
      />

      <h2 id="what">外来種とは — 「人が運んだかどうか」がポイント</h2>
      <p>
        環境省は外来種を、
        「もともとその地域にいなかったのに、人間の活動によって他の地域から入ってきた生物」と説明しています。
      </p>
      <p>
        大事なのは<strong>「人の手で運ばれたかどうか」</strong>です。海外から来た生き物だけではありません。
        国内の生き物でも、本来いない地域へ人が移せば「国内由来の外来種」になります。
        ある川で捕まえた魚を遠くの別の川に放すことも、その土地にとっては外来種を持ち込むことになるのです。
      </p>
      <p>
        外来種は、もともといた生き物を食べたり、すみかや食べ物を奪ったりします。
        環境省は、主な影響として<strong>生態系・人の生命や体・農林水産業</strong>の 3 つを挙げています。
      </p>
      <p>
        一度定着した外来種を取り除くには、長い年月と多くの人手、費用がかかります。
        <strong>最初から持ち込まない・放さない</strong>ことが、いちばん確実で負担の少ない対策です。
      </p>

      <h2 id="law">法律で決まっていること</h2>
      <p>
        外来種のうち、生態系や人、農林水産業に被害を及ぼす(またはそのおそれがある)ものは、
        外来生物法で<strong>「特定外来生物」</strong>に指定されています。
        環境省の一覧では 166 種類が指定されており(2026 年 12 月に確認)、アライグマやフイリマングースもその一つです。
      </p>
      <p>
        2023 年 6 月 1 日からは、ミドリガメとして知られるアカミミガメと、アメリカザリガニが
        <strong>「条件付特定外来生物」</strong>になりました。
        家庭で広く飼われているため、規制の一部が外されています。違いを表にまとめます。
      </p>

      <DataTable
        title="飼う・譲る・放す — 何が許されているか"
        head={[
          "行為",
          "特定外来生物(アライグマなど)",
          "条件付特定外来生物(アカミミガメ・アメリカザリガニ)",
        ]}
        rows={[
          ["家で飼う", "許可が必要", "許可・届出なしで飼える"],
          [
            "知人に無償で少数を譲る",
            "許可が必要",
            "できる(多くの人に配る「頒布(はんぷ)」は不可)",
          ],
          ["売る・買う・輸入する", "許可が必要", "許可が必要"],
          ["野外に放す・逃がす", "禁止", "禁止(どんな理由でも)"],
        ]}
        caption="特定外来生物を個人が許可なく野外に放すと、3 年以下の拘禁刑または 300 万円以下の罰金の対象です。ペットとして許可なく飼った場合は 1 年以下の拘禁刑または 100 万円以下の罰金。拘禁刑は、2025 年に懲役と禁錮をまとめてできた刑の名前です。"
        source={
          <>
            <a href="https://www.env.go.jp/nature/intro/1law/bassoku.html" target="_blank" rel="noopener noreferrer">
              環境省「罰則について」
            </a>
            、
            <a
              href="https://www.env.go.jp/nature/intro/2outline/regulation/jokentsuki.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              環境省「条件付特定外来生物」
            </a>
          </>
        }
      />

      <p>
        条件付特定外来生物は、管理が不十分で自力で逃げた場合も違法になることがあります。
        環境省は「どのような理由であっても、野外に放したり逃がしたりすることは違法」としています。
      </p>

      <h2 id="raccoon">身近な例: アライグマ</h2>
      <p>
        アライグマは北米原産の動物です。環境省の『アライグマ防除の手引き』(2025 年 3 月改訂)によると、
        国内で最初に野生化が確認されたのは 1962 年で、愛知県の動物園から逃げたと考えられる個体でした。
      </p>
      <p>
        1970 年代後半、アライグマが主人公のテレビアニメが放映され、ペットとして大量に輸入されました。
        ところが、成長すると気性が荒くなる個体が多く、捨てられたり逃げ出したりして各地に定着しました。
        2024 年の市町村アンケートでは、沖縄県を除くすべての都道府県で生息が確認されています。
      </p>

      <BarChart
        title="アライグマによる農作物の被害金額(全国)"
        unit="億円"
        data={[
          { label: "2022 年度", value: 4.5, note: "4 億 5 千万円を超えた(手引きの記述)" },
          { label: "2024 年度", value: 6.9, highlight: true, note: "約 6 億 9 千万円(6 億 8,655 万円)" },
        ]}
        format={(v) => v.toFixed(1)}
        caption="2022 年度は手引きの記述(「4 億 5 千万円を超えた」)をもとに 4.5 億円として描いています。"
        source={
          <>
            <a
              href="https://www.env.go.jp/nature/intro/3control/files/araiguma_tebiki_kansei.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              環境省『アライグマ防除の手引き』(2025 年 3 月改訂)
            </a>
            、
            <a
              href="https://www.maff.go.jp/j/seisan/tyozyu/higai/hogai_zyoukyou/h_zyokyo2/attach/pdf/r6_higai-2.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              農林水産省「令和 6 年度 野生鳥獣による農作物被害状況」
            </a>
          </>
        }
      />

      <p>手引きでは、ほかにも次のような被害が報告されています。</p>
      <ul>
        <li>
          <strong>作物</strong>: トウモロコシ、スイカ、メロン、ブドウなど甘い作物を好みます。
        </li>
        <li>
          <strong>在来の生き物</strong>: 北海道では、ニホンザリガニやエゾサンショウウオを食べたり、アオサギの集団営巣地を放棄させたりした例があります。
        </li>
        <li>
          <strong>家や文化財</strong>: 屋根裏をふん尿で汚したり、社寺の柱に爪を立てて登り、傷めたりします。
        </li>
        <li>
          <strong>感染症</strong>: 野生化した個体から、レプトスピラという細菌が見つかった報告があります。
        </li>
      </ul>
      <p>
        よく似たハクビシンとの見分け方や、家に入られたときの対策は
        <Link href="/articles/raccoon-masked-palm-civet">アライグマ・ハクビシン対策</Link>で説明しています。
      </p>

      <Callout label="獣医師の視点" tone="blue">
        アライグマは「かわいいから」と飼われ、「手に負えないから」と捨てられてきました。
        捕獲されて命を落とす個体も、もとは人の都合で日本に連れてこられた動物です。
        防除の現場では、苦痛の少ない方法で扱うことが求められています。
        外来種対策は、動物を敵とみなすことではなく、
        <strong>人が作った問題の後始末を、できるだけ誠実に行うこと</strong>だと考えています。
      </Callout>

      <h2 id="amami">奄美大島のマングース根絶 — 25 年かかった取り組み</h2>
      <p>
        2024 年 9 月 3 日、環境省は<strong>奄美大島からフイリマングースを根絶した</strong>と宣言しました。
        30 頭ほどから始まった問題が、どこまで広がり、どう終わったのかを見てみます。
      </p>

      <BarChart
        title="奄美大島のマングースの数(推定)"
        unit="頭"
        data={[
          { label: "1979 年ごろ(持ち込み)", value: 30, note: "約 30 頭(棒が短くて見えにくい値です)" },
          { label: "2000 年", value: 10000, highlight: true, note: "推定 約 1 万頭" },
          { label: "2018 年 4 月以降", value: 0, note: "最後の 1 頭を捕獲。以後、生息の確かな証拠なし" },
        ]}
        source={SRC_AMAMI}
      />

      <Steps
        title="奄美のマングース — 持ち込みから根絶宣言まで"
        steps={[
          { title: "1979 年ごろ", body: "沖縄島から 30 頭ほどが持ち込まれ、放される。" },
          { title: "1993 年", body: "地元の市町村が捕獲を始める。" },
          {
            title: "2000 年",
            body: "国(当時の環境庁)と鹿児島県が本格的な防除を開始。この年、推定 1 万頭まで増えていた。",
          },
          {
            title: "2005 年",
            body: "特定外来生物に指定。捕獲の専門チーム「奄美マングースバスターズ」が結成され、3 万個以上のわな、300 台以上のカメラ、探索犬を使って探した。",
          },
          { title: "2018 年 4 月", body: "最後の 1 頭を捕獲。その後約 6 年間、確かな証拠は見つからなかった。" },
          {
            title: "2024 年 9 月",
            body: "2 つの方法で根絶の確率を 99.7% と 98.9% と推定し、根絶を宣言。",
          },
        ]}
        caption="長く定着した繁殖集団を計画的な捕獲で根絶した例として、それまで世界で最も広かったのは 115ha の島でした。奄美大島は 7 万 1,200ha あり、環境省は「世界初の成果」としています。"
        source={SRC_AMAMI}
      />

      <p>
        マングースが減るにつれて、アマミノクロウサギ、アマミトゲネズミ、ケナガネズミ、オオトラツグミなどの回復が確認され、
        マングースによる農畜産物の被害もなくなりました。
      </p>
      <p>
        一方で環境省は、マングースが持ち込まれなければ、被害も捕獲も、関係者の長い苦労もなかった、という趣旨も述べています。
        <strong>持ち込まないことが何よりの対策</strong>だという教訓です。
      </p>

      <h2 id="three">入れない・捨てない・拡げない</h2>
      <p>
        環境省は、一人ひとりが守ることを「外来種被害予防三原則」としてまとめています。
      </p>
      <ul>
        <li>
          <strong>入れない</strong>: 悪い影響を与えるおそれのある外来種を、もともといない地域に入れない。
        </li>
        <li>
          <strong>捨てない</strong>: 飼っている生き物を最後まで管理し、捨てない。逃がさない・放さないことも含みます。
        </li>
        <li>
          <strong>拡げない</strong>: すでに野外にいる外来種を、ほかの地域に拡げない。増やさないことも含みます。
        </li>
      </ul>
      <p>
        環境省の用語集では、「逃がしてあげる」ことも、飼育を放棄する「遺棄」にあたるとされています。
        生き物を思っての行動でも、放された先では、在来の生き物のすみかや食べ物を奪うことがあります。
      </p>

      <DoDont
        title="入れない・捨てない・拡げない — 暮らしの中で"
        dos={[
          "迎える前に寿命を調べ、最後まで飼う",
          "捕まえた生き物は、飼わないならその場で観察して終わりにする",
          "気になる生き物は、写真と場所を記録して市町村へ",
          "生ごみ・果物・ペットフードを外に出しっぱなしにしない(アライグマなどを寄せない)",
        ]}
        donts={[
          "飼えなくなった生き物を川や池に放す(「逃がしてあげる」も捨てるのと同じ)",
          "水槽の水草や小さな生き物を川に流す",
          "旅行先や別の川の生き物を持ち帰って放す",
        ]}
      />

      <h2 id="found">見つけたとき・飼えなくなったとき</h2>
      <p>迷ったときは、次の流れで考えてください。</p>

      <DecisionFlow
        title="外来種かもしれない生き物、どうする?"
        nodes={[
          {
            question: "野外で見かけた?",
            yes: "素手でさわらず、離れて写真を撮り、場所と日時を市町村の環境担当へ。特定外来生物を許可なく生きたまま運ぶことは禁止です。",
          },
          {
            question: "アライグマなどが庭や畑に出る?",
            yes: "自分でわなを仕掛けず、市町村に相談。捕まえるには、狩猟免許・捕獲の許可・自治体の防除のいずれかが必要です。",
          },
          {
            question: "飼っている生き物を飼えなくなった?",
            yes: "家族や知人、購入したお店、動物愛護の窓口に相談し、責任をもって飼える人に譲る。野外には放さない。",
            no: "最後まで飼う。",
          },
        ]}
      />

      <p>
        野生のアライグマにかまれたり、ひっかかれたりしたときは、医療機関に相談してください。
        捕獲の手続きは<Link href="/articles/nuisance-wildlife-capture">野生動物の捕獲と法律</Link>で説明しています。
      </p>
      <p>
        あわせて<Link href="/articles/wildlife-feeding">野生動物への餌付け</Link>、
        <Link href="/articles/endangered-species-japan">日本の絶滅危惧種</Link>もご覧ください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "家で飼っているミドリガメ(アカミミガメ)は、これからも飼えますか?",
            a: (
              <>
                はい。許可や届出なしで、これまでどおり飼えます。
                ただし、野外に放したり逃がしたりすることは、どんな理由でも違法です。最後まで飼ってください。
              </>
            ),
            aText:
              "はい。許可や届出なしで、これまでどおり飼えます。ただし、野外に放したり逃がしたりすることは、どんな理由でも違法です。最後まで飼ってください。",
          },
          {
            q: "捕まえたアメリカザリガニを家で飼ってもいいですか?",
            a: (
              <>
                飼うことはできます。ただ、一度持ち帰った個体は原則として野外に戻せません。
                環境省は、飼うつもりがないなら持ち帰らないよう、また交番や役所に届けないよう呼びかけています。
              </>
            ),
            aText:
              "飼うことはできます。ただ、一度持ち帰った個体は原則として野外に戻せません。環境省は、飼うつもりがないなら持ち帰らないよう、また交番や役所に届けないよう呼びかけています。",
          },
          {
            q: "庭や畑にアライグマが出ます。自分で捕まえてもいいですか?",
            a: (
              <>
                自分の判断では捕まえられません。狩猟免許による狩猟、鳥獣保護管理法にもとづく捕獲の許可、
                外来生物法にもとづく自治体の防除のいずれかが必要です。
                市町村によっては捕獲の体制があるので、まず市町村に相談してください。
              </>
            ),
            aText:
              "自分の判断では捕まえられません。狩猟免許による狩猟、鳥獣保護管理法にもとづく捕獲の許可、外来生物法にもとづく自治体の防除のいずれかが必要です。まず市町村に相談してください。",
          },
          {
            q: "国内の生き物なら、別の場所に放しても問題ありませんか?",
            a: (
              <>
                問題になることがあります。国内の生き物でも、本来いない地域に人が移せば「国内由来の外来種」になります。
                捕まえた場所以外には放さないでください。
              </>
            ),
            aText:
              "問題になることがあります。国内の生き物でも、本来いない地域に人が移せば国内由来の外来種になります。捕まえた場所以外には放さないでください。",
          },
          {
            q: "外来種を駆除するのはかわいそうではありませんか?",
            a: (
              <>
                そう感じるのは自然なことです。外来種は、自ら望んで来たのではなく、人が持ち込んだ生き物です。
                だからこそ、新たに持ち込まない・捨てないことが、捕獲される動物を増やさないいちばんの方法です。
                防除でも、苦痛の少ない方法で扱うことが求められています。
              </>
            ),
            aText:
              "そう感じるのは自然なことです。外来種は人が持ち込んだ生き物です。だからこそ新たに持ち込まない・捨てないことが、捕獲される動物を増やさないいちばんの方法です。防除でも苦痛の少ない方法で扱うことが求められています。",
          },
        ]}
      />

      <h2 id="references">参考文献</h2>
      <References
        items={[
          {
            title: "日本の外来種対策 — 外来種問題を考える",
            citation: <>環境省 自然環境局(外来種の定義、国内由来の外来種、外来種被害予防三原則)</>,
            href: "https://www.env.go.jp/nature/intro/2outline/invasive.html",
            linkText: "環境省 →",
          },
          {
            title: "用語集(遺棄)",
            citation: <>環境省 自然環境局</>,
            href: "https://www.env.go.jp/nature/intro/1law/yougo.html",
            linkText: "環境省 →",
          },
          {
            title: "特定外来生物等一覧",
            citation: <>環境省 自然環境局(2026 年 12 月閲覧。特定外来生物 166 種類)</>,
            href: "https://www.env.go.jp/nature/intro/2outline/list.html",
            linkText: "環境省 →",
          },
          {
            title: "罰則について",
            citation: <>環境省 自然環境局(外来生物法の罰則)</>,
            href: "https://www.env.go.jp/nature/intro/1law/bassoku.html",
            linkText: "環境省 →",
          },
          {
            title: "アメリカザリガニ・アカミミガメの規制について(条件付特定外来生物)",
            citation: <>環境省 自然環境局(2023 年 6 月 1 日施行)</>,
            href: "https://www.env.go.jp/nature/intro/2outline/regulation/jokentsuki.html",
            linkText: "環境省 →",
          },
          {
            title: "アライグマ防除の手引き(地域から構築する効果的な防除)",
            citation: <>環境省 自然環境局、2025 年 3 月改訂</>,
            href: "https://www.env.go.jp/nature/intro/3control/files/araiguma_tebiki_kansei.pdf",
            linkText: "環境省(PDF)→",
          },
          {
            title: "令和 6 年度 野生鳥獣による農作物被害状況(参考 1・鳥獣種類別の被害金額)",
            citation: <>農林水産省(アライグマの被害金額 6 億 8,655 万円)</>,
            href: "https://www.maff.go.jp/j/seisan/tyozyu/higai/hogai_zyoukyou/h_zyokyo2/attach/pdf/r6_higai-2.pdf",
            linkText: "農林水産省(PDF)→",
          },
          {
            title: "奄美大島における特定外来生物フイリマングースの根絶の宣言について",
            citation: <>環境省 報道発表資料、2024 年 9 月 3 日</>,
            href: "https://www.env.go.jp/press/press_03661.html",
            linkText: "環境省 →",
          },
          {
            title: "奄美大島における特定外来生物フイリマングースの根絶の宣言について(詳細資料)",
            citation: <>環境省 沖縄奄美自然環境事務所、2024 年 9 月 3 日</>,
            href: "https://kyushu.env.go.jp/okinawa/awcc/pdf/20240903-1.pdf",
            linkText: "環境省(PDF)→",
          },
        ]}
      />
    </ArticleShell>
  );
}
