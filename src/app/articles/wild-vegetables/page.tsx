import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("wild-vegetables")!;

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
        <strong>結論</strong>: 春〜初夏のクマ人身被害は主に山の中で起き、山の中の被害で最も多いのが
        <strong>「山菜・キノコ採り」</strong>の最中です (環境省の分析)。冬眠明けで空腹の個体・子連れの母グマと、
        屈み込んで地面に集中する人間の組み合わせは、年間で最も危険な状況の 1 つです。
        4〜6 月は装備・場所・時間帯のすべてを「クマ前提」で組んでください。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            春〜初夏の被害は主に山の中。<strong>山の中での被害で最も多いのが「山菜・キノコ採り」</strong> (環境省)。
          </>,
          <>
            冬眠明けで空腹の個体・子連れ母グマと、<strong>屈んで地面に集中する人間</strong>は危険な組合せ。
          </>,
          <>
            4〜6月は<strong>装備・場所・時間帯をすべて「クマ前提」</strong>で組む。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "spring-risk", title: "春のクマがなぜ危険か" },
          { id: "stats", title: "山菜採り中の被害が多い理由" },
          { id: "where", title: "危険な場所と時間帯" },
          { id: "gear", title: "山菜採り用の装備チェックリスト" },
          { id: "behavior", title: "現場での立ち回り" },
          { id: "encounter", title: "母グマと遭遇したら" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="spring-risk">春のクマがなぜ危険か</h2>
      <p>
        春 (4〜6 月) は冬眠から出たばかりのクマが活動を再開する時期で、
        年間で最も警戒すべきタイミングの一つです。
      </p>
      <ul>
        <li>
          <strong>空腹</strong>: 冬眠は秋に蓄えた栄養で乗り切り、冬眠明けの春から夏にかけては体重が減っていく時期のため、
          食べ物を求めて動き回ります。
        </li>
        <li>
          <strong>子連れの母グマが多い</strong>: 1〜2 月に冬眠中の巣穴で出産した母グマは、
          雪解けとともに子グマを連れて行動を始めます。子を守ろうとする母グマは、驚くと防衛的な攻撃をしやすくなります。
        </li>
        <li>
          <strong>食べ物が人と重なる</strong>: タケノコやフキ、山菜など、
          人間が山菜として狙うもの<em>そのもの</em>がクマの食べ物でもあります。
        </li>
      </ul>
      <p>
        詳しい背景は<Link href="/articles/spring">春のクマ対策</Link>と
        <Link href="/articles/diet">クマの食性</Link>を参照してください。
      </p>

      <h2 id="stats">山菜採り中の被害が多い理由</h2>
      <p>
        環境省が令和 5〜7 年度の全国の人身被害を分析した資料では、被害の多い年も少ない年も、
        春〜初夏の被害は主に森林・河川敷など「クマの生息域」で起きていました。
        生息域での被害 (172 件) を被害者の行動で分けると、「山菜・キノコ採り等」が最も多くなっています。
        東北では、ネマガリダケ (チシマザサのタケノコ) 採りの時期に被害が相次ぐ年もあります。
      </p>
      <ul>
        <li>
          <strong>食べ物の競合</strong>: クマも同じタケノコ・若芽を食べているため、
          採り場で出会いやすい。
        </li>
        <li>
          <strong>姿勢が無防備</strong>: しゃがみ込み・前傾で視野が狭く、
          クマの接近に気づくのが遅れる。
        </li>
        <li>
          <strong>夢中になる</strong>: 人もクマも採集・採食に夢中になり、お互いに気づかないまま近づきすぎてしまう。
        </li>
      </ul>

      <h2 id="where">危険な場所と時間帯</h2>
      <p>場所と時間でリスクは大きく変わります。</p>
      <ul>
        <li>
          <strong>沢筋・谷筋</strong>: 川のそばでは水音で鈴や声が周りに響きにくい。
        </li>
        <li>
          <strong>やぶ・見通しの悪い場所</strong>: やぶはクマの通り道になりやすく、見通しが悪いと接近に気づきにくい。
          意識して大きな音や声を出す。
        </li>
        <li>
          <strong>明け方・夕方</strong>: クマの行動が活発な時間帯。環境省も山菜・キノコ採りでは「明け方・日の入り前後に行動しない」ことを勧めている。日中も遭遇はあり得る。
        </li>
      </ul>

      <h2 id="gear">山菜採り用の装備チェックリスト</h2>
      <ul>
        <li>
          <strong>クマよけスプレー (腰のホルスター)</strong>:
          屈み姿勢からでもすぐ取り出せる位置に携帯し、取り出し方を事前に練習しておく。詳しくは
          <Link href="/articles/bear-spray">クマよけスプレーの使い方</Link>。
        </li>
        <li>
          <strong>鈴 + ホイッスル</strong>: 鈴は立ち止まっている間は鳴らないので、
          定期的にホイッスルを吹く・声を出すなど能動的な「人間サイン」を加える。
        </li>
        <li>
          <strong>明るい色の衣類</strong>: 視認性が遠くから取れるもの。
        </li>
        <li>
          <strong>救急セット (止血パッド・三角巾)</strong>:
          クマによるけがは頭部に集中します (環境省の分析では受傷部位の 77% が頭部)。
          <Link href="/articles/first-aid">応急処置と通報</Link>を参照。
        </li>
        <li>
          <strong>携帯電話 (圏外メモを準備)</strong>:
          山深い場所では圏外のことも多いので、家族への入山時刻・予定経路の事前共有を必須に。
        </li>
        <li>
          <strong>弁当・食べ物用の密閉容器</strong>:
          食べ物の匂いがもれないよう密閉して持ち歩き、残飯やごみは持ち帰る。
        </li>
      </ul>

      <h2 id="behavior">現場での立ち回り</h2>
      <ol>
        <li>
          <strong>1 人で奥へ入らない</strong>:
          複数人で動き、採取に夢中になって同行者と離れないようにする (距離が開くと単独行動と同じ)。
        </li>
        <li>
          <strong>こまめに立ち上がって周囲を確認</strong>:
          屈み姿勢のままだと、近くまで来られても気づけません。クマは木登りが得意なので頭上にも目を配る。
        </li>
        <li>
          <strong>風下に注意</strong>: 風向きによっては、クマが匂いで人の接近に気づけないことがあります。
          音は風向きに左右されにくいので、声や音で存在を知らせ続ける。
        </li>
        <li>
          <strong>子グマの姿や鳴き声に気づいたら即離脱</strong>:
          母グマがすぐ近くにいる前提で行動。
        </li>
        <li>
          <strong>フン・足跡・爪痕などの痕跡を見つけたら静かに立ち去る</strong>:
          近くにクマがいる可能性があります。その場にとどまらない。
        </li>
      </ol>

      <h2 id="encounter">母グマと遭遇したら</h2>
      <p>
        山菜採りの現場で最も警戒すべきは、子連れの母グマとの突発接近です。
      </p>
      <ul>
        <li>
          <strong>子グマを先に見つけた場合</strong>: 写真撮影は絶対 NG。
          見えない母グマがすでにあなたを警戒している前提で、静かに後退・離脱。
          詳細は<Link href="/articles/cub-handling">子グマを見たらどうする</Link>。
        </li>
        <li>
          <strong>母グマと至近距離 (10m 以内)</strong>:
          走らない・背を向けない。クマを見ながらゆっくり離れる。大声や物を投げて威嚇しない。
          ホルスターのスプレーに手をかけ、向かってきたら十分に引き付けて顔に向けて噴射 (射程は 5m 程度の製品が多い)。
        </li>
        <li>
          <strong>突進されて間に合わなかったら</strong>:
          うつ伏せになり顔・胸・腹を地面側に隠し、両手で首の後ろを守る (リュックは背負ったまま)。
          ツキノワグマは一撃を与えた後すぐ立ち去ることが多いとされます。
          ツキノワグマでもヒグマでも基本は同じです。
          <Link href="/articles/playing-dead">死んだふりは効くのか</Link>も参照。
        </li>
      </ul>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "毎年通っている山なら大丈夫?",
            a: (
              <>
                「いつもの山」だからこそ警戒が緩みます。クマの出没状況は年によって変わり、
                エサが不作の年には行動範囲が大きく変わります。毎回「初めて入る山」と思って
                装備・確認を組むのが安全です。
              </>
            ),
            aText:
              "「いつもの山」だからこそ警戒が緩みます。クマの出没状況は年によって変わるため、毎回「初めて入る山」と思って装備・確認を組むのが安全です。",
          },
          {
            q: "ラジオを大音量でかければクマは寄ってこない?",
            a: (
              <>
                音で人の存在を知らせ、クマに先に気づいて避けてもらうのは対策の基本です。
                ただし、鈴やラジオの音に自ら近づいてくる個体も確認されています。
                音だけに頼らず、複数人での行動やスプレーの携帯など複数の手段と組み合わせを。
              </>
            ),
            aText:
              "音で人の存在を知らせるのは対策の基本ですが、鈴やラジオの音に近づいてくる個体も確認されています。音だけに頼らず複数の手段と組み合わせてください。",
          },
          {
            q: "タケノコ採りで沢沿いに入る予定だが、安全な時間帯は?",
            a: (
              <>
                「この時間なら安全」という時間帯はありません。クマが特に活発な明け方と夕方は避け、
                日中も鈴・声・スプレーの備えを続けてください。
              </>
            ),
            aText:
              "安全と言い切れる時間帯はありません。クマが特に活発な明け方と夕方は避け、日中も備えを続けてください。",
          },
          {
            q: "山菜の収穫物の匂いはクマを呼ぶ?",
            a: (
              <>
                山菜の香りがクマを呼び寄せるかどうかは、はっきりした裏付けがありません。
                注意したいのは弁当やお菓子など人の食べ物です。密閉容器に入れて匂いがもれないようにし、
                残飯やごみは持ち帰ってください。クマに会っても、食べ物の入った荷物を置いて逃げるのは避けてください。
              </>
            ),
            aText:
              "山菜の香りがクマを呼ぶかははっきりしませんが、弁当など人の食べ物は密閉容器に入れ、ごみは持ち帰ってください。食べ物の入った荷物を置いて逃げるのも避けてください。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：環境省の資料と照らし合わせ、襲われたときの対処 (反撃の記述を削除)、スプレーの使い方、危険な場所、ラジオや食べ物の匂いに関する記述を公的な指針に沿って改めました。</p>
    </ArticleShell>
  );
}
