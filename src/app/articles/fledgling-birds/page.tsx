import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints, Callout, References } from "@/components/ArticleCards";
import { DecisionFlow, DoDont, MonthCalendar, Steps } from "@/components/ArticleFigures";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("fledgling-birds")!;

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
            地面のヒナの多くは<strong>飛ぶ練習中の「巣立ちビナ」</strong>。親鳥は近くで見守っています。
          </>,
          <>
            人がそばにいると親鳥は戻れません。<strong>拾わずに、その場を離れる</strong>のがいちばんの助けです。
          </>,
          <>
            危ない場所なら<strong>近くの茂みへ移すだけ</strong>。拾ってしまったら、なるべく早く元の場所へ戻します。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "what", title: "地面のヒナは「巣立ちビナ」" },
          { id: "check", title: "見つけたときの判断" },
          { id: "picked", title: "拾ってしまったら" },
          { id: "mammals", title: "シカやウサギの子どもも同じ" },
          { id: "family", title: "家族で話しておくこと" },
          { id: "faq", title: "よくある質問" },
          { id: "references", title: "参考文献" },
        ]}
      />

      <h2 id="what">地面のヒナは「巣立ちビナ」</h2>
      <p>
        野鳥のヒナは、まだ上手に飛べないうちに巣を離れることが多くあります。
        これが「巣立ちビナ」です。体は羽毛におおわれていても、まだ親鳥のようには飛べません。
      </p>
      <p>
        和歌山県によると、巣立ちから自立するまでには<strong>2 週間〜1 か月ほど</strong>かかります。
        その間、親鳥はエサを運び、飛び方やエサの採り方、危険の避け方を教えます。
        地面のヒナは、飛ぶ練習の合間に休んでいたり、親鳥がエサを運んでくるのを待っていたりするのです。
      </p>

      <MonthCalendar
        title="ヒナに出会いやすい季節"
        rows={[
          {
            label: "鳥の繁殖期（「ヒナを保護した」という問い合わせが多い時期）",
            months: [5, 6, 7, 8],
            tone: "amber",
          },
          {
            label: "「ヒナを拾わないで!!」キャンペーンの期間（2010 年の発表）",
            months: [4, 5, 6, 7],
            tone: "emerald",
          },
        ]}
        caption="地域や鳥の種類によって時期は前後します。"
        source="環境省「行政における傷病鳥獣救護の考え方と地域の取組み事例」（京都府のガイドラインの紹介）、日本野鳥の会ほか 3 団体の報道発表（2010 年 4 月）"
      />

      <p>
        環境省の資料が紹介する京都府のガイドラインによると、この時期の「ヒナを保護した」という問い合わせには、
        飛ぶ練習中のヒナや、親鳥からエサをもらうのを待っているヒナがかなり含まれています。
      </p>

      <h3>拾うと、親鳥が世話に戻れなくなる</h3>
      <p>
        近くに親の姿が見えないと、置き去りにされたように見えます。
        けれども、<strong>人が近くにいると、親鳥は警戒してヒナに近づけません</strong>。
        沖縄県は、親の姿が見えなくても、人が離れると親鳥が戻ってくることがほとんどだと説明しています。
      </p>
      <p>
        善意で拾っても、ヒナは親鳥から引き離されてしまいます。
        このため、環境省の資料や沖縄県・熊本県などは、ヒナを拾うことを「誘拐」と呼んで注意をうながしています。
      </p>
      <p>
        人がヒナを育てることも、とても難しいことです。
        栃木県は、数時間おきのエサやりが必要で、ほとんどが数日で死んでしまうと伝えています。
        環境省の資料（京都府のガイドラインの紹介）も、人が育てたヒナが自然に戻って自立できる可能性は「極めて低い」としています。
        こうした理由から、多くの都道府県は野鳥のヒナを救護の対象にしていません。
      </p>

      <Callout label="人のにおいは気にしなくて大丈夫" tone="stone">
        「人が触ったら、においで親が育てなくなる」という話を聞くことがあります。
        日本野鳥の会は「親鳥は人の臭いは気にしません」としています。
        ヒナを戻したり茂みへ移したりすることを、ためらう必要はありません。
        親鳥にとって妨げになるのは、においよりも、人がそばに居続けることです。
      </Callout>

      <h2 id="check">見つけたときの判断</h2>
      <p>
        日本野鳥の会のパンフレットは、けがの有無、羽毛が生えそろっているか、巣の場所が分かるかを順に確かめる流れ図で対応を示しています。
        これに県の案内を加えて整理しました。
      </p>

      <DecisionFlow
        title="地面にヒナがいたら"
        nodes={[
          {
            question: "明らかなけががある?",
            yes: (
              <>
                拾う前に都道府県の鳥獣保護の担当窓口へ相談します（
                <Link href="/articles/injured-wildlife">けがをした野生動物を見つけたら</Link>）。
              </>
            ),
          },
          {
            question: "羽毛が生えそろっている?",
            yes: (
              <>
                巣立ちビナです。触らずに、その場を離れます。
                車道やネコのそばなど危ない場所にいるときだけ、近くの茂みの中や木の枝の上に移してから離れます。
              </>
            ),
          },
          {
            question: "巣が見えて、手が届く?",
            yes: "巣に戻します。",
          },
          {
            question: "巣ごと落ちている?",
            yes: "巣を容器に入れて固定するか、そのまま置いておきます。固定にむき出しのガムテープは使いません（ヒナや親鳥が絡まるおそれ）。",
            no: "親鳥が見つけやすい近くの茂みなどに置きます。巣が見当たらなければ、空き容器やザルを仮の巣にする方法もあります。",
          },
        ]}
        caption="移すときは、親鳥がヒナの鳴き声を聞きつけられる範囲にとどめます。遠くへ運んだり、家に持ち帰ったりはしません。"
        source="日本野鳥の会パンフレット「野鳥のヒナと出会ったら？」、兵庫県、栃木県（ガムテープ・木の枝）、神奈川県（鳴き声が聞こえる範囲）、熊本県（仮の巣）"
      />

      <p>
        ヒナに触るときは、使い捨て手袋をするか、段ボールなどを使って直接触れないようにします（兵庫県）。
        触ったあとは石けんで手を洗ってください。
      </p>

      <h2 id="picked">拾ってしまったら</h2>
      <p>
        子どもが拾ってきた、思わず連れて帰ってしまった。そんなときも、あわてなくて大丈夫です。
      </p>

      <Steps
        title="拾ってしまったときの手順"
        steps={[
          {
            title: "なるべく早く、拾った場所に戻す",
            body: "時間がたつほど、親鳥と再会しにくくなります。",
          },
          {
            title: "エサや水は与えない",
            body: "ストレスになったり、体が濡れて冷えたりして、かえって弱らせます。",
          },
          {
            title: "戻せない・けががあるときは県の窓口へ",
            body: "拾った場所が分からないときや、明らかなけががあるときは、都道府県の担当窓口に相談します。",
          },
        ]}
        caption="栃木県の救護事業の報告（2013 年度）では、間違って保護されたヒナについて、保護からおおむね 1 週間以内なら、できるだけ早く元の場所に戻すよう頼んでいました。"
        source="環境省「行政における傷病鳥獣救護の考え方と地域の取組み事例」、栃木県「傷病野生鳥獣救護事業（平成 25 年度 業務報告）」"
      />

      <p>
        野鳥は「鳥獣保護管理法」で守られていて、スズメのような身近な鳥のヒナでも、許可なく捕まえたり飼ったりすることはできません。
        法律のくわしい内容は<Link href="/articles/injured-wildlife#law">けがをした野生動物を見つけたら</Link>で説明しています。
      </p>

      <h2 id="mammals">シカやウサギの子どもも同じ</h2>
      <p>
        同じことが、けものの子どもにも起こります。
        環境省の資料（京都府のガイドラインの紹介）によると、ニホンジカ、カモシカ、ノウサギ、タヌキなどは、
        乳を飲ませている子どもを茂みなどに隠して、エサを採りに出かけることがあります。
      </p>
      <p>
        草むらでじっとしている子ジカや子ウサギも、親とはぐれたとは限りません。
        触らずに、静かにその場を離れてください。
        子ジカについては<Link href="/articles/sika-deer">ニホンジカの記事</Link>でも触れています。
      </p>
      <p>
        なお、子グマの近くには母グマがいる可能性が高く、人の安全のためにもすぐに離れる必要があります（
        <Link href="/articles/cub-handling">子グマを見たらどうする</Link>）。
      </p>

      <h2 id="family">家族で話しておくこと</h2>
      <DoDont
        title="巣立ちの季節に気をつけること"
        dos={[
          "地面のヒナを見つけたら、その場を離れる",
          "危ない場所にいるときだけ、近くの茂みや木の枝へ移す",
          "触るときは手袋や段ボールを使い、触ったら手を洗う",
          "飼いネコは室内で飼う",
          "庭木の剪定（枝切り）の前に、鳥の巣がないか確かめる",
          "住んでいる都道府県の窓口の電話番号を確かめておく",
        ]}
        donts={[
          "家に持ち帰る",
          "エサや水を与える",
          "遠くへ運ぶ",
          "そばで長く見守り続ける",
        ]}
        source="日本野鳥の会パンフレット、環境省「行政における傷病鳥獣救護の考え方と地域の取組み事例」、兵庫県・神奈川県の案内ページ"
      />

      <p>
        環境省の資料には、飼いネコに襲われてけがをした野鳥の保護依頼が例として挙がっています。
        ネコを外に出さないことも、ヒナを守る助けになります。
      </p>

      <Callout label="「ヒナを拾わないで!!」キャンペーン" tone="stone">
        日本野鳥の会、日本鳥類保護連盟、野生動物救護獣医師協会の 3 団体が、巣立ちビナとの接し方を伝えるために共同で続けているキャンペーンです。
        日本野鳥の会は 20 年以上続けているとしています。
        ポスターには「近くには親鳥がいるからだいじょうぶ。そっと、その場からはなれてね」と書かれています。
      </Callout>

      <p>
        野生動物との距離のとり方は、<Link href="/articles/wildlife-feeding">エサやりの問題</Link>とも共通しています。
        守るべき希少な鳥については<Link href="/articles/endangered-species-japan">日本の絶滅危惧種</Link>をご覧ください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "雨が降っていて、寒そうでかわいそうです。",
            a: (
              <>
                巣立ちビナは、もともと屋外で親鳥に世話をされながら育ちます。
                心配なときは、雨をしのげる近くの茂みや枝の上に移す程度にして、その場を離れてください。
              </>
            ),
            aText:
              "巣立ちビナはもともと屋外で親鳥に世話をされながら育ちます。心配なときは近くの茂みや枝の上に移す程度にして、その場を離れてください。",
          },
          {
            q: "子どもが拾ってきてしまいました。何日もたっています。",
            a: (
              <>
                エサや水は与えずに、まず都道府県の鳥獣保護の担当窓口へ相談してください。
                時間がたつほど親鳥と再会しにくくなりますが、戻すべきかどうかは状況によります。
                子どもには、ヒナが親鳥のもとで育つことの大切さを、叱らずに伝えてあげてください。
              </>
            ),
            aText:
              "エサや水は与えずに、まず都道府県の鳥獣保護の担当窓口へ相談してください。時間がたつほど親鳥と再会しにくくなりますが、戻すべきかは状況によります。子どもには叱らずに理由を伝えてあげてください。",
          },
        ]}
      />

      <h2 id="references">参考文献</h2>
      <References
        items={[
          {
            title: "行政における傷病鳥獣救護の考え方と地域の取組み事例（平成 30 年 3 月）",
            citation: <>環境省 自然環境局（ヒナ・幼獣の「誘拐」、野生復帰の可能性）</>,
            href: "https://www.env.go.jp/nature/choju/effort/effort13/jirei.pdf",
            linkText: "環境省（PDF）→",
          },
          {
            title: "「ヒナを拾わないで!!」キャンペーン（2010 年 4 月 2 日 報道発表）",
            citation: <>日本野鳥の会・日本鳥類保護連盟・野生動物救護獣医師協会</>,
            href: "https://www.wbsj.org/press/pdf/100402.pdf",
            linkText: "日本野鳥の会（PDF）→",
          },
          {
            title: "キャンペーンポスター「ヒナを拾わないで!!」",
            citation: <>日本野鳥の会</>,
            href: "https://www.wbsj.org/fukyu/hirowanaide/img/hina_2018.pdf",
            linkText: "日本野鳥の会（PDF）→",
          },
          {
            title: "パンフレット「野鳥のヒナと出会ったら？」（2023 年改訂）",
            citation: <>日本野鳥の会（「親鳥は人の臭いは気にしません」）</>,
            href: "https://www.wbsj.org/fukyu/hirowanaide/img/pamphlet2023.pdf",
            linkText: "日本野鳥の会（PDF）→",
          },
          {
            title: "鳥獣の保護及び管理並びに狩猟の適正化に関する法律（第 8 条・第 83 条）",
            citation: <>e-Gov 法令検索</>,
            href: "https://laws.e-gov.go.jp/law/414AC0000000088",
            linkText: "e-Gov →",
          },
          {
            title: "傷病野生鳥獣救護",
            citation: <>和歌山県（巣立ちから自立までの期間）</>,
            href: "https://www.pref.wakayama.lg.jp/prefg/032600/yasei/shobyochoju.html",
            linkText: "和歌山県 →",
          },
          {
            title: "傷ついた野生鳥獣を見つけたら",
            citation: <>沖縄県</>,
            href: "https://www.pref.okinawa.jp/kurashikankyo/shizenseibutsu/1018702/1004568.html",
            linkText: "沖縄県 →",
          },
          {
            title: "弱っている野鳥やヒナとの関わり方",
            citation: <>兵庫県</>,
            href: "https://web.pref.hyogo.lg.jp/nk20/syoubyoutyoujuu.html",
            linkText: "兵庫県 →",
          },
          {
            title: "けがや病気の野生鳥獣について",
            citation: <>神奈川県</>,
            href: "https://www.pref.kanagawa.jp/docs/t4i/cnt/f986/p10112.html",
            linkText: "神奈川県 →",
          },
          {
            title: "傷病鳥獣Q＆A",
            citation: <>栃木県</>,
            href: "https://www.pref.tochigi.lg.jp/d56/kanrika/syoubyouchoujuu.html",
            linkText: "栃木県 →",
          },
          {
            title: "傷病野生鳥獣救護事業（平成 25 年度 業務報告）",
            citation: <>栃木県（誤認保護されたヒナへの対応）</>,
            href: "https://www.pref.tochigi.lg.jp/d57/documents/shoubyou.pdf",
            linkText: "栃木県（PDF）→",
          },
          {
            title: "ヒナを拾わないで！",
            citation: <>熊本県（仮の巣の作り方）</>,
            href: "https://www.pref.kumamoto.jp/soshiki/52/229961.html",
            linkText: "熊本県 →",
          },
          {
            title: "傷ついた野生鳥獣を見かけたら手を出さず、見守るようにしましょう",
            citation: <>長野県</>,
            href: "https://www.pref.nagano.lg.jp/yasei/sangyo/ringyo/choju/joho/onegai/shobyo.html",
            linkText: "長野県 →",
          },
        ]}
      />
    </ArticleShell>
  );
}
