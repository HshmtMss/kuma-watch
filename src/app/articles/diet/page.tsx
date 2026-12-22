import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("diet")!;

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
        <strong>結論</strong>: クマは雑食ですが、季節ごとに食べ物がガラッと変わります。
        春は若芽・タケノコ、夏は昆虫・果実、秋はブナの実・ドングリ・栗、と<strong>食性カレンダーが行動エリアを左右します</strong>。
        これを知っておくと「いつ・どこ」で遭遇しやすいかの予測精度が上がります。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            クマは雑食だが<strong>季節ごとに食べ物がガラッと変わる</strong>。
          </>,
          <>
            <strong>春=若芽・タケノコ／夏=昆虫・果実／秋=ブナの実・ドングリ・栗</strong>。
          </>,
          <>
            食性カレンダーを知ると<strong>「いつ・どこ」で遭遇しやすいか</strong>の予測精度が上がる。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "omnivore", title: "クマは植物寄りの雑食" },
          { id: "spring-food", title: "春: 若芽・山菜・タケノコ" },
          { id: "summer-food", title: "夏: 昆虫・果実・蜂の巣" },
          { id: "autumn-food", title: "秋: ブナの実・ドングリ・栗・柿" },
          { id: "winter", title: "冬: 冬眠 (ほとんど食べない)" },
          { id: "human-food", title: "人里の食料に慣れる怖さ" },
          { id: "predicting", title: "食性から出没予測へ" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="omnivore">クマは植物寄りの雑食</h2>
      <p>
        ツキノワグマもヒグマも、食べ物の大部分は植物です。
        肉食のイメージを持たれがちですが、主なエネルギー源は木の実や草などの植物です。
        ただし「食べられるものは何でも食べる」雑食性なので、シカの死骸・サケ・昆虫・人間の生ゴミまで、機会があれば手を出します。
      </p>

      <h2 id="spring-food">春: 若芽・山菜・タケノコ</h2>
      <p>
        4〜6 月は冬眠明けの時期。芽吹いたばかりの草木の若芽や草本、山菜、タケノコなどを食べます。
        特に <strong>タケノコ (ネマガリダケなど)</strong> はクマがよく食べるもので、人間の山菜採りと場所も時期も重なります。
        詳細は <Link href="/articles/spring">春のクマ対策</Link> を参照。
      </p>

      <h2 id="summer-food">夏: 昆虫・果実・蜂の巣</h2>
      <p>
        7〜8 月は、山の食べ物が一年のうちで少ない時期とされます。クマは草や昆虫、果実など、さまざまなものを食べてしのぎます。
      </p>
      <ul>
        <li><strong>アリ・ハチ・幼虫</strong>: アリなどの昆虫や、ハチの卵・幼虫を食べる</li>
        <li><strong>蜂の巣</strong>: ミツバチの巣箱や軒下などにできたハチの巣を壊し、ハチミツや蜂の子 (幼虫) を食べる</li>
        <li><strong>キイチゴ類・サクラ類の実</strong>: 夏に熟す野生の果実</li>
        <li><strong>シカの死骸</strong>: 機会があれば腐肉も食べる</li>
      </ul>

      <h2 id="autumn-food">秋: ブナの実・ドングリ・栗・柿</h2>
      <p>
        秋、特に 10〜11 月は冬眠に備えて食欲が増す時期 (飽食期)。
        冬眠に備えて脂肪を蓄えるため、食べ物を求めて広く動き回ります。
      </p>
      <ul>
        <li><strong>ブナの実、ミズナラ・コナラのドングリ</strong>: 秋の重要な食べ物。実りの豊凶によって出没の多さが大きく変わる</li>
        <li><strong>栗・クルミ</strong>: 集落近くの栗の木もクマを引き寄せる</li>
        <li><strong>柿</strong>: 集落の柿の木はクマを誘引する典型例</li>
        <li><strong>果樹園のリンゴなど</strong>: 本州では、クマによる農作物被害のうち果樹の被害が最も多い</li>
        <li><strong>ヤマブドウ・サルナシ</strong>: つる性の野生果実</li>
      </ul>
      <p>
        ブナやドングリの凶作年は山の食べ物が不足し、人里へ出てくるクマが増えやすくなります。
        詳細は <Link href="/articles/autumn">秋のクマ対策</Link>、
        <Link href="/articles/why-increasing">出没増加の原因</Link> を参照。
      </p>

      <h2 id="winter">冬: 冬眠 (ほとんど食べない)</h2>
      <p>
        冬はおおむね 11 月下旬〜12 月ごろから 3〜5 月ごろまで冬眠します (時期は地域や年で変わります)。木の根元の穴、岩の隙間、樹洞などで代謝を下げて過ごし、その間はほとんど何も食べません。
        ただし冬から春先にかけて、冬眠穴の周辺で人がクマに襲われる事故も起きています。クマが冬眠に使いそうな場所には近づかず、穴を不用意にのぞかないようにしましょう。
      </p>

      <h2 id="human-food">人里の食料に慣れる怖さ</h2>
      <p>
        一度人里の食料 (生ゴミ・果実・養蜂・ペットフード・飼料) を食べたクマは、それを「効率の良い餌場」として記憶します。
        その食べ物に執着し、繰り返し人里に出てくるようになります。
        この「餌付け状態」を作らないことが地域全体の防護に直結します。詳細は <Link href="/articles/home-protection">家庭・果樹園のクマ対策</Link> を参照。
      </p>

      <h2 id="predicting">食性から出没予測へ</h2>
      <p>
        食性カレンダーを知っておくと、「いつ・どこ」で遭遇しやすいかが見えてきます。
      </p>
      <ul>
        <li>5〜6 月の竹林・ササやぶ → タケノコ目当て</li>
        <li>7〜8 月の山林 → アリなどの昆虫、キイチゴ類・サクラ類の実</li>
        <li>9〜11 月のブナ林・ナラ林 → ブナの実・ドングリ</li>
        <li>10〜11 月の集落の柿の木周辺 → 柿の実</li>
      </ul>
      <p>
        くまウォッチの地域ページで季節ごとの目撃傾向を確認しつつ、食性カレンダーを重ねて見ると予測精度が上がります。
      </p>


      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "クマは肉食ですか?",
            a: (
              <>
                植物寄りの雑食です。ツキノワグマもヒグマも食べ物の大部分は植物です。ただし機会があればシカの死骸・サケ・昆虫・人間の生ゴミまで何でも食べます。
              </>
            ),
            aText:
              "植物寄りの雑食です。ツキノワグマもヒグマも食べ物の大部分は植物です。ただし機会があれば動物質も食べます。",
          },
          {
            q: "ドングリが凶作だとなぜ出没が増える?",
            a: (
              <>
                冬眠前に必要な栄養を山中で得にくくなり、食べ物を探して広く動くうちに、栗・柿・果樹園・生ゴミなど人里の食料にたどり着く個体が増えるためと考えられています。
              </>
            ),
            aText:
              "冬眠前に必要な栄養を山中で得にくくなり、食べ物を探して広く動くうちに、栗・柿・果樹園・生ゴミなど人里の食料にたどり着く個体が増えるためと考えられています。",
          },
          {
            q: "蜂の巣を襲うのは本当?",
            a: (
              <>
                本当です。ハチミツや蜂の子 (幼虫) はクマの好物で、養蜂の巣箱や、民家の軒下などにできたハチの巣が壊される事例が多くあります。養蜂家にとってクマは深刻な被害源で、巣箱を電気柵で囲う対策が有効とされています。
              </>
            ),
            aText:
              "本当です。ハチミツや蜂の子 (幼虫) はクマの好物で、養蜂の巣箱や、民家の軒下などにできたハチの巣が壊される事例が多くあります。養蜂家にとってクマは深刻な被害源で、巣箱を電気柵で囲う対策が有効とされています。",
          },
          {
            q: "クマはサケを食べるの?",
            a: (
              <>
                ヒグマはサケを食べます。知床半島などサケ類が自然に遡上する川では、秋の重要な食べ物になっています。環境省の資料では、サケ類が遡上する川で重要な食べ物となるのは「特にヒグマ」とされています。
              </>
            ),
            aText:
              "ヒグマはサケを食べます。知床半島などサケ類が自然に遡上する川では、秋の重要な食べ物になっています。環境省の資料では、サケ類が遡上する川で重要な食べ物となるのは「特にヒグマ」とされています。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：夏の果実の例や冬眠の時期、蜂の巣・サケに関する説明を環境省の資料に合わせて改め、出典で確かめられない記述を削りました。</p>
    </ArticleShell>
  );
}
