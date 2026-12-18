import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, Callout, References } from "@/components/ArticleCards";
import { DataTable, DoDont, Steps } from "@/components/ArticleFigures";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("wildlife-feeding")!;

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

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const SRC_AI_MANUAL = (
  <Ext href="https://www.env.go.jp/content/000342149.pdf">
    環境省「野鳥等における高病原性鳥インフルエンザに係る対応技術マニュアル」
  </Ext>
);
const SRC_BEAR_MANUAL = (
  <Ext href="https://www.env.go.jp/nature/choju/docs/docs5-4a/pdfs/manual_full.pdf">
    環境省「クマ類の出没対応マニュアル 改定版」(2021 年 3 月)
  </Ext>
);

export default function Page() {
  return (
    <ArticleShell meta={meta}>
      <KeyPoints
        label="この記事のポイント"
        items={[
          <>
            エサをもらった動物は<strong>人を怖がらなくなり</strong>、人の近くに出てくるようになります。
          </>,
          <>
            動物が 1 か所に集まると、<strong>鳥インフルエンザなどの病気</strong>が広がりやすくなります。
          </>,
          <>
            生ごみや取り残した果実、外に置いたペットフードも、<strong>知らないうちのエサやり</strong>になります。片づけるのがいちばんの対策です。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why", title: "エサやりが招く 3 つの困りごと" },
          { id: "habituation", title: "人に慣れる — 日光のサル、知床のヒグマ" },
          { id: "crowding", title: "集まりすぎると — 病気ともめごと" },
          { id: "unintentional", title: "知らないうちのエサやり — 家のまわりを見直す" },
          { id: "rules", title: "法律や条例のルール" },
          { id: "outing", title: "出かけた先でできること" },
          { id: "faq", title: "よくある質問" },
          { id: "references", title: "参考文献" },
        ]}
      />

      <h2 id="why">エサやりが招く 3 つの困りごと</h2>
      <p>
        エサをあげる人の多くは、「お腹をすかせてかわいそう」「近くで見たい」という気持ちからです。
        その気持ち自体は自然なものです。
      </p>
      <p>
        ただ、国も、保護のための計画的な給餌などを除き、<strong>安易な餌付けは防ぐべきもの</strong>としています。
        環境省が鳥獣保護管理法にもとづいて定めた基本指針に、そう書かれています。
        起きることは、大きく 3 つに分けられます。
      </p>

      <DataTable
        title="エサやりで起きること"
        head={["困りごと", "何が起きるか", "この記事の例"]}
        rows={[
          [
            "人に慣れる",
            "人を怖がらず、人里に出てくる。人や作物への被害につながり、最後は捕獲されることも",
            "日光のサル、知床のヒグマ",
          ],
          [
            "病気が広がる",
            "密集した場所で感染が広がる。人の靴がウイルスを運ぶおそれも",
            "2016 年度の鳥インフルエンザ",
          ],
          [
            "集まりすぎる",
            "その場所が本来養える数を超える。ふん・羽・鳴き声で近所が困る",
            "井の頭池のカモ、街のハト",
          ],
        ]}
        source={
          <>
            環境省の基本指針(「鳥獣への安易な餌付けの防止」の項。{SRC_AI_MANUAL}に抜粋あり)
          </>
        }
      />

      <h2 id="habituation">人に慣れる — 日光のサル、知床のヒグマ</h2>
      <p>
        野生動物はもともと、人を警戒して距離をとります。
        ところが、人のそばで楽に食べ物が手に入ると覚えると、その警戒心が弱まります。これを「人慣れ」といいます。
      </p>

      <Steps
        title="日光のサル — エサやりから対策まで"
        steps={[
          {
            title: "1980 年代",
            body: "いろは坂や中宮祠地区で、エサやりによって人に慣れたサルの群れが生まれる。",
          },
          {
            title: "被害が出る",
            body: "物産店や車に入り込んだり、観光客の土産物の袋を奪ったりするようになる。",
          },
          { title: "1997 年", body: "サルの保護管理計画がつくられる。" },
          {
            title: "条例",
            body: "旧日光市が、サルへの餌付けを禁止する条例を全国で初めて施行。",
          },
          {
            title: "その後",
            body: "観光客への呼びかけと、人に慣れた群れを追い払うパトロールを続け、一定の成果があったとされる。",
          },
        ]}
        source={
          <Ext href="https://www.pref.tochigi.lg.jp/d04/eco/shizenkankyou/shizen/saruhogokannri3.html">
            栃木県「ニホンザルの管理」
          </Ext>
        }
      />

      <p>
        サルの被害と対策は<Link href="/articles/japanese-macaque">ニホンザルの記事</Link>で詳しく扱っています。
      </p>

      <h3>クマ: 一度覚えると戻りにくい</h3>
      <p>
        クマは学習能力の高い動物です(<Link href="/articles/bear-learning">クマの学習能力</Link>)。
        人の食べ物や生ごみの味を覚えたクマは、同じ場所に何度も来るようになることがあります。
      </p>
      <p>
        知床国立公園について環境省は、釣った魚をその場でさばく行為がヒグマを引き寄せる大きな要因だとして、
        魚はすべて持ち帰るよう呼びかけています。写真を撮るために近づきすぎることも、人慣れを進めるとしています。
        エサを手渡すことだけがエサやりではない、ということです。
      </p>

      <Callout label="獣医師の視点" tone="stone">
        人に慣れて、人に危害を加えるおそれが高くなった動物は、最終的に捕獲されることがあります。
        いちばんの動物思いは、エサをあげずに、距離を保って見守ることです。
      </Callout>

      <h2 id="crowding">集まりすぎると — 病気ともめごと</h2>
      <p>
        エサがある場所には、本来その場所が養える以上の動物が集まります。
        そこで起きるのが、病気の広がりと、近所とのもめごとです。
      </p>

      <h3>鳥インフルエンザ</h3>
      <p>
        環境省の鳥インフルエンザ対応マニュアルには、2016 年度の発生時に、エサやりで多くの水鳥が密集していた場所で感染が続いたことが記されています。
        マニュアルは、水鳥が集まる池や湖に看板を立てるなど、エサやりをやめてもらう呼びかけを行政に求めています。
        エサをあげた人の靴底にふんが付き、ウイルスを別の場所へ運ぶおそれにも触れています。
      </p>
      <p>
        同じマニュアルは、生ごみや、漁で出た売り物にならない魚などを放置することも、
        カラスや猛禽類(ワシやタカの仲間)、野生の哺乳類へのエサやりと同じ結果になると注意しています。
      </p>
      <p>
        野生動物には人にうつる病気もあります。<strong>手で直接あげない・触らない・触ったら手を洗う</strong>は、どんな場合でも守りたいことです。
        詳しくは<Link href="/articles/sfts-ticks">マダニと SFTS</Link>、
        <Link href="/articles/bear-zoonosis">クマと人獣共通感染症</Link>もご覧ください。
      </p>

      <h3>池のカモ、街のハト</h3>
      <p>
        東京都の井の頭池では、1970 年代後半から、来園者がまくポップコーンやパンを目当てにオナガガモなどのカモが集まり、
        その数は 1,000 羽を超えていました。
        2007 年に都と地域の団体がエサやりをやめるよう呼びかけると、来園者に受け入れられ、
        カモの数は自然の食べ物で暮らせる数に落ち着いたといいます。
      </p>
      <p>
        街なかのハトでは、エサやりで集まったハトのふんや羽、鳴き声が、周りに住む人の困りごとになっています。
        エサをあげる人とふんを掃除する人が別だと、地域のもめごとにもなりかねません。
      </p>

      <h2 id="unintentional">知らないうちのエサやり — 家のまわりを見直す</h2>
      <p>
        エサを「あげている」つもりがなくても、動物にとっては同じことがあります。
        環境省のクマ類の出没対応マニュアルは、住宅や農地のまわりでクマを引き寄せるものを挙げ、
        <strong>最も効果的な対策は取り除くこと</strong>だとしています。
      </p>

      <DataTable
        title="エサになっているもの、どう片づける?"
        head={["引き寄せるもの", "家でできること"]}
        rows={[
          [
            "柿・栗などの果樹",
            "収穫しない実は早めに取る。使わない木は伐ることも検討する。秋には庭先の柿の木にクマが一晩中とどまった例もある",
          ],
          ["落ちた果実・畑の取り残し・廃果・野菜くず", "放置しない"],
          [
            "生ごみ・コンポスト",
            "生ごみは屋内に置き、収集日の朝に出す。コンポストに肉・魚・果物などにおいの強いものを入れない",
          ],
          ["外に置いたペットフード", "ペットのエサは屋内で与え、食べ残しは片づける"],
          ["ぬか漬けなど、においの強い食品", "屋外に置かない"],
          ["油かすなどの有機肥料、家畜のエサ", "取り除く"],
        ]}
        caption="クマだけでなく、イノシシ、サル、ハクビシン、アライグマなども、人の近くで食べ物が手に入る場所を覚えます。"
        source={SRC_BEAR_MANUAL}
      />

      <p>
        家のまわりのクマ対策は<Link href="/articles/home-protection">自宅・果樹園のクマ対策</Link>、
        市街地に出てくるクマは<Link href="/articles/urban-bear">市街地に出るクマ</Link>、
        ほかの動物は<Link href="/articles/wildlife-damage-basics">獣害対策の基本</Link>や
        <Link href="/articles/raccoon-masked-palm-civet">アライグマ・ハクビシン</Link>で説明しています。
      </p>

      <h2 id="rules">法律や条例のルール</h2>
      <p>エサやりは、場所によっては法律や条例で制限されています。主な例をまとめます。</p>

      <DataTable
        title="エサやりを制限する主なルール"
        head={["場所・対象", "いつから", "内容", "従わないと"]}
        rows={[
          [
            "国立公園・国定公園の特別地域など(自然公園法)。野生の鳥類・哺乳類",
            "2022 年 4 月 1 日",
            "エサやり、著しく近づく・付きまとう行為",
            "職員の指示に従わないと 30 万円以下の罰金",
          ],
          [
            "大阪府箕面市。サル",
            "2010 年 4 月 1 日",
            "エサやりの禁止",
            "指導→勧告→命令。従わないと 1 万円以下の過料",
          ],
          [
            "東京都大田区。公共の場所のハト・カラス",
            "2022 年 4 月 1 日",
            "エサやりの禁止",
            "被害を出し、指導に従わないと過料 5,000 円の場合あり",
          ],
          [
            "東京都板橋区。公共の場所のハト等",
            "2025 年 4 月 1 日",
            "エサやりの禁止",
            "命令に従わないと 5 万円以下の過料",
          ],
        ]}
        caption="過料は、刑罰である罰金とは違い、行政上の決まりに違反したときに科されるお金です。国立公園などの規制では、個人の庭先にある小鳥の給餌台のように、公園の利用に支障のないものは対象外とされています。"
        source={
          <>
            <Ext href="https://laws.e-gov.go.jp/law/332AC0000000161">自然公園法(第 37 条・第 86 条)</Ext>
            、
            <Ext href="https://www.env.go.jp/content/000048018.pdf">環境省 自然環境局長通知(2022 年)</Ext>
            、
            <Ext href="https://www.city.minoh.lg.jp/bunkazai/kinshijoureishikou.html">箕面市</Ext>
            、
            <Ext href="https://www.city.ota.tokyo.jp/seikatsu/sumaimachinami/kankyou/karasu/kyuji_jyourei.html">大田区</Ext>
            、
            <Ext href="https://www.city.itabashi.tokyo.jp/tetsuduki/pet/yasei/1055155.html">板橋区</Ext>
          </>
        }
      />

      <p>
        ルールは地域ごとに違います。旅行先では、看板や自治体のお知らせを確認してください。
        条例がない場所でも、エサをあげないことが基本です。
      </p>

      <h2 id="outing">出かけた先でできること</h2>

      <DoDont
        title="出かけた先で"
        dos={[
          "写真は離れて撮る",
          "お弁当やおやつの食べ残し・包み紙は持ち帰る",
          "子どもと「なぜエサをあげないのか」を話しておく",
          "動物やふんに触れたら手を洗う",
        ]}
        donts={[
          "エサをあげる・手渡す",
          "近づきすぎる・付きまとう",
          "釣った魚や内臓を、川辺や海岸に捨てる",
        ]}
      />

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "少しだけなら、エサをあげてもいいですか?",
            a: (
              <>
                おすすめしません。1 人が少しでも、同じ場所で多くの人があげれば、
                動物は「ここに来れば食べ物がある」と覚えます。
                人慣れや、集まることによる病気の広がりは、こうした積み重ねで起こります。
              </>
            ),
            aText:
              "おすすめしません。1 人が少しでも、同じ場所で多くの人があげれば、動物は「ここに来れば食べ物がある」と覚えます。人慣れや、集まることによる病気の広がりは、こうした積み重ねで起こります。",
          },
          {
            q: "冬は食べ物が少なくてかわいそう。助けてあげるべきでは?",
            a: (
              <>
                冬に食べ物が減るのは自然の一部で、野生動物はそれに合わせて暮らしています。
                人がエサをあげると、その場所に動物が集まりすぎたり、人に頼るようになったりします。
                見守ることが、動物にとっていちばんの助けです。
              </>
            ),
            aText:
              "冬に食べ物が減るのは自然の一部で、野生動物はそれに合わせて暮らしています。人がエサをあげると、その場所に動物が集まりすぎたり、人に頼るようになったりします。見守ることが動物にとっていちばんの助けです。",
          },
          {
            q: "近所でエサをあげている人を見かけたら?",
            a: (
              <>
                直接注意すると、トラブルになることがあります。
                公園なら管理者に、地域のことなら市町村の環境・鳥獣担当の窓口に相談するのが確実です。
              </>
            ),
            aText:
              "直接注意すると、トラブルになることがあります。公園なら管理者に、地域のことなら市町村の環境・鳥獣担当の窓口に相談するのが確実です。",
          },
          {
            q: "庭に小鳥のエサ台を置くのもだめですか?",
            a: (
              <>
                国立公園などの規制でも、庭先の小鳥の給餌台は、公園の利用に支障がなければ対象外とされています。
                ただし、鳥インフルエンザが出ている時期や地域では、鳥を集めることは控えたほうが安心です。
                クマやサルが出る地域では、こぼれたエサがほかの動物を引き寄せることもあります。
                地域の状況に合わせて見直してください。
              </>
            ),
            aText:
              "国立公園などの規制でも、庭先の小鳥の給餌台は公園の利用に支障がなければ対象外とされています。ただし鳥インフルエンザが出ている時期や地域では控えたほうが安心です。クマやサルが出る地域では、こぼれたエサがほかの動物を引き寄せることもあるので、地域の状況に合わせて見直してください。",
          },
          {
            q: "野良猫へのエサやりも同じですか?",
            a: (
              <>
                猫は野生動物ではなく、扱う法律や考え方が違います(動物愛護管理法など)。
                ただ、外に置いたキャットフードは、ハクビシンやアライグマ、地域によってはクマなどの野生動物も引き寄せます。
                外にエサを置きっぱなしにしないでください。猫のことは、市町村や保健所の窓口に相談してください。
              </>
            ),
            aText:
              "猫は野生動物ではなく、扱う法律や考え方が違います。ただ、外に置いたキャットフードはハクビシンやアライグマ、地域によってはクマなどの野生動物も引き寄せます。外にエサを置きっぱなしにしないでください。猫のことは市町村や保健所の窓口に相談してください。",
          },
          {
            q: "弱っている動物やヒナを見つけたら、エサをあげてもいいですか?",
            a: (
              <>
                自分の判断でエサをあげたり、持ち帰って飼ったりしないでください。
                野生の鳥や獣を捕まえたり飼ったりするには、原則として法律上の許可が必要です。
                まずは都道府県や市町村の鳥獣担当の窓口に相談してください。
                詳しくは<Link href="/articles/injured-wildlife">けがをした野生動物を見つけたら</Link>と
                <Link href="/articles/fledgling-birds">ヒナを拾わないで</Link>をご覧ください。
              </>
            ),
            aText:
              "自分の判断でエサをあげたり、持ち帰って飼ったりしないでください。野生の鳥や獣を捕まえたり飼ったりするには、原則として法律上の許可が必要です。まずは都道府県や市町村の鳥獣担当の窓口に相談してください。",
          },
        ]}
      />

      <h2 id="references">参考文献</h2>
      <References
        items={[
          {
            title: "野鳥等における高病原性鳥インフルエンザに係る対応技術マニュアル II. 対応編",
            citation: "環境省自然環境局。基本指針の「鳥獣への安易な餌付けの防止等」の抜粋を含む",
            href: "https://www.env.go.jp/content/000342149.pdf",
          },
          {
            title: "鳥獣の保護及び管理を図るための事業を実施するための基本的な指針(第 14 次)",
            citation: "環境省告示第 61 号(令和 8 年 12 月 14 日)。I 第六 7「鳥獣への安易な餌付けの防止」",
            href: "https://www.env.go.jp/nature/choju/plan/pdf/plan1-1b-R08.pdf",
          },
          {
            title: "自然公園法の一部を改正する法律の施行について",
            citation: "環境省自然環境局長通知(2022 年 4 月 1 日)。餌付け・接近行為の規制の考え方",
            href: "https://www.env.go.jp/content/000048018.pdf",
          },
          {
            title: "自然公園法施行令の一部を改正する政令等の閣議決定について",
            citation: "環境省 報道発表(2021 年 9 月 14 日。2022 年 4 月 1 日施行)",
            href: "https://www.env.go.jp/press/109984.html",
          },
          {
            title: "自然公園法(昭和 32 年法律第 161 号)",
            citation: "e-Gov 法令検索。第 37 条(特別地域等での餌付け等の規制)、第 86 条(罰則)",
            href: "https://laws.e-gov.go.jp/law/332AC0000000161",
          },
          {
            title: "ニホンザルの管理",
            citation: "栃木県。日光の餌付けの経緯と餌付け禁止条例",
            href: "https://www.pref.tochigi.lg.jp/d04/eco/shizenkankyou/shizen/saruhogokannri3.html",
          },
          {
            title: "「箕面市サル餌やり禁止条例」が平成22年4月1日から施行されています",
            citation: "大阪府箕面市",
            href: "https://www.city.minoh.lg.jp/bunkazai/kinshijoureishikou.html",
          },
          {
            title: "大田区ハト・カラスへの給餌による被害防止条例",
            citation: "東京都大田区",
            href: "https://www.city.ota.tokyo.jp/seikatsu/sumaimachinami/kankyou/karasu/kyuji_jyourei.html",
          },
          {
            title: "「東京都板橋区ハト等への給餌による被害防止条例」を制定しました",
            citation: "東京都板橋区",
            href: "https://www.city.itabashi.tokyo.jp/tetsuduki/pet/yasei/1055155.html",
          },
          {
            title: "かいぼりを軸とした自然再生の取組をつたえる(No.30)",
            citation: "東京都西部公園緑地事務所・認定 NPO 法人生態工房(2021 年 12 月)。井の頭池のカモ類とエサやり",
            href: "https://www.kensetsu.metro.tokyo.lg.jp/content/000056242.pdf",
          },
          {
            title: "クマ類の出没対応マニュアル 改定版",
            citation: "環境省自然環境局(2021 年 3 月)。住宅・農地周辺の誘引物",
            href: "https://www.env.go.jp/nature/choju/docs/docs5-4a/pdfs/manual_full.pdf",
          },
          {
            title: "先端部地区でのヒグマ対策",
            citation: "環境省 知床国立公園(釣った魚の扱い、接近による人慣れ)",
            href: "https://www.env.go.jp/park/shiretoko/guide/sirecoco/bear02/index.html",
          },
        ]}
      />
    </ArticleShell>
  );
}
