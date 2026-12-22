import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("night-encounter")!;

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
        <strong>結論</strong>: クマは基本的に昼行性ですが、人里に近づくときは<strong>明け方と夕方 (薄明薄暮)</strong> に動くことが多く、秋は夜間の活動も増えます。
        ヘッドライトは「広角で広く照らす + 遠射で確認」の二段構え、
        音は「人間の話し声を一定して出す」、後退は「来た道へ・走らない」が基本です。
        暗いとクマに気づくのが遅れ、至近距離での鉢合わせになりやすいため、日中以上に予防が大切です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            人里近くのクマは<strong>明け方と夕方（薄明薄暮）</strong>に動くことが多い。秋は夜の活動も増える。
          </>,
          <>
            ライトは<strong>「広角で広く＋遠射で確認」</strong>の二段構え。音は人の話し声を一定して出す。
          </>,
          <>
            後退は<strong>来た道へ・走らない</strong>。テント・小屋では食料のにおいを残さない。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-risky", title: "なぜ夜のクマは危険か" },
          { id: "headlamp", title: "ヘッドライトの当て方" },
          { id: "sound", title: "音の出し方 — 鈴だけに頼らない" },
          { id: "if-met", title: "出会ってしまったら" },
          { id: "tent", title: "テント・小屋でのクマ" },
          { id: "predatory", title: "捕食型攻撃の判断" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-risky">なぜ夜のクマは危険か</h2>
      <ul>
        <li>
          <strong>活動ピーク</strong>:
          ツキノワグマは基本的に昼行性だが、人里に近づくときは明け方と夕方に動くことが多い。秋は夜間の活動も増える。
          早朝の出発や夕方の下山と重なりやすく、暗さで警戒が薄くなる。
        </li>
        <li>
          <strong>暗いと人の目は利かない</strong>:
          夜は見える範囲が大きく狭まる。クマに気づくのが遅れ、至近距離での鉢合わせになりやすい。
        </li>
        <li>
          <strong>テント・小屋への侵入は別対応</strong>:
          テントや小屋に入ってくる・つけ回してくるといった行動は捕食的な攻撃のサイン。死んだふりはせず反撃する
          (<Link href="/articles/playing-dead">死んだふりは効くのか</Link>)。
        </li>
      </ul>

      <h2 id="headlamp">ヘッドライトの当て方</h2>
      <p>夜間遭遇でライトの使い方が結果を分けます。</p>
      <ul>
        <li>
          <strong>広角ワイド光で全周を継続点灯</strong>:
          物影が動かないことを確認しながら歩く。クマの目はライトを反射して光ることがあり、見つける手がかりになる。
        </li>
        <li>
          <strong>違和感を感じたら遠射 (スポット) に切替</strong>:
          遠くまで届くハイ光で確認。ヘッドライトとサブライトの 2 灯があると安心。
        </li>
        <li>
          <strong>クマを照らし続ける</strong>:
          クマを見つけたら、位置と動きを見失わないようライトを向け続ける。
          ライトでクマを追い払えるとは考えず、後退とスプレーの準備を優先する。
        </li>
        <li>
          <strong>歩くときは白色光で</strong>:
          赤色モードは夜目の保護にはなるが暗く、周囲を確認するには白色光が向く。
        </li>
      </ul>
      <p>
        装備の選び方は<Link href="/articles/night-gear">夜間装備とヘッドライト</Link>。
      </p>

      <h2 id="sound">音の出し方 — 鈴だけに頼らない</h2>
      <ul>
        <li>
          <strong>定期的に話し声を出す</strong>:
          鈴は立ち止まると鳴らず、沢の音などでかき消されることもある。
          話し声は「人間がいる」ことを伝えるサインになる。
        </li>
        <li>
          <strong>ホイッスル</strong>:
          緊急時の単発用と思われがちだが、ときどき吹くことで「人間がいる」サインを出せる。
        </li>
        <li>
          <strong>ラジオ</strong>:
          ザックに小型ラジオを入れ、人の話し声番組を流しっぱなしにする。
        </li>
        <li>
          <strong>クマ鈴</strong>:
          夜間は補助。単独で頼らず、声 + 笛 + ラジオの 3 段構え推奨。
          詳しい議論は<Link href="/articles/bear-bell">クマ鈴は本当に効果がある?</Link>。
        </li>
      </ul>

      <h2 id="if-met">出会ってしまったら</h2>
      <ol>
        <li>
          <strong>動かない・走らない</strong>:
          走ると追跡を誘発する (<Link href="/articles/bear-speed">走力 — 逃げ切れない理由</Link>)。
        </li>
        <li>
          <strong>ライトでクマを照らし続ける</strong>:
          位置と動きを見失わない。
        </li>
        <li>
          <strong>低い声で話しかける</strong>:
          「人間だ」というサインを送る。叫ばない。
        </li>
        <li>
          <strong>ゆっくり後退</strong>:
          来た道に向けて。クマと正面を向いたまま。
        </li>
        <li>
          <strong>突進されたらスプレー</strong>:
          ホルスターから抜き、噴射が届くのは数 m なので、クマが十分近づいてから顔に向けて噴射。風向きに注意
          (<Link href="/articles/bear-spray">使い方</Link>)。
        </li>
        <li>
          <strong>接触が避けられなければ防御姿勢</strong>:
          両腕で顔や頭を覆ってうつ伏せになり、リュックは背負ったままにする。
          伏せても攻撃が続く・引きずられる場合は、顔や鼻を狙って反撃する。
        </li>
      </ol>

      <h2 id="tent">テント・小屋でのクマ</h2>
      <p>
        テントの中にいるときに襲われたら、死んだふりはせず反撃します (米国立公園局 NPS の指針)。屋外での遭遇とは対応が異なります。
      </p>
      <ul>
        <li>
          <strong>音と光で大きく抵抗</strong>:
          鍋を叩く・大声を出す・ライトを向ける。
          人がいることをはっきり知らせる。
        </li>
        <li>
          <strong>テント内で襲われたら反撃する</strong>:
          伏せずに、手元の物で顔や鼻を狙って抵抗する。複数人なら集まって一緒に抵抗する。
        </li>
        <li>
          <strong>スプレーを構えて備える</strong>:
          テント内でのスプレー発射は最終手段 (風向きや狭さで自分も浴びやすい)。
        </li>
        <li>
          <strong>食料の保管</strong>:
          テント内に食料を持ち込まない。
          詳しくは<Link href="/articles/bear-canister">フードコンテナ・フードハングの使い方</Link>。
        </li>
      </ul>

      <h2 id="predatory">捕食型攻撃の判断</h2>
      <p>
        つけ回す・接近を続ける・テント内に入ってくる、は捕食的な攻撃の典型サイン。
        この場合「死んだふり」は逆効果で、全力抵抗が生存戦略です。
      </p>
      <ul>
        <li>離れても後をつけてくる・何度も近づいてくる</li>
        <li>動かなくても噛み続ける・引きずろうとする</li>
      </ul>
      <p>
        該当したら全力で抵抗。詳しくは<Link href="/articles/playing-dead">死んだふりは効くのか</Link>。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "夜のテント泊はやめるべき?",
            a: (
              <>
                クマ生息地でのテント泊は完全に避ける必要はありませんが、
                <strong>食料・歯磨き粉・化粧品など匂いの強いもの</strong>はテント外のフードコンテナへ。
                テント内に匂いの出るものを置かないのが原則です。山小屋利用が選べるなら山小屋を優先。
              </>
            ),
            aText:
              "完全に避ける必要はありませんが、匂いの強いものはテント外のフードコンテナへ。テント内に匂いの出るものを置かないのが原則。山小屋を選べるなら優先してください。",
          },
          {
            q: "ヘッドライトの明るさはどれくらい必要?",
            a: (
              <>
                遠くまで照らせるメインライトに、予備のサブライトを組み合わせるのがおすすめです。
                バッテリー切れに備えて予備電池も。
              </>
            ),
            aText:
              "遠くまで照らせるメインライトに予備のサブライトを組み合わせ、予備電池も携行してください。",
          },
          {
            q: "夕方の下山で時間が遅れたら?",
            a: (
              <>
                日没前に下山できないと判断したら、無理に進まず<strong>その場でビバーク</strong>を選ぶことも検討を。
                暗い中を無理に歩き続けるより、安全な場所で待機した方がよい場面があります。
                家族・関係者へ連絡し、ヘッドライト + 防寒 + ホイッスル + スプレーで朝まで凌ぐ計画を。
              </>
            ),
            aText:
              "日没前に下山できないなら無理に進まず、安全な場所でのビバークも選択肢。家族に連絡し、ライト・防寒・ホイッスル・スプレーで朝を待つ計画を立ててください。",
          },
        ]}
      />

      <ArticleSummary
        points={[
          "クマは基本的に昼行性だが、人里に近づくときは明け方と夕方 (薄明薄暮) に動くことが多く、秋は夜間の活動も増える。",
          "ヘッドライトは広角ワイド + 遠射スポットの二段構え。",
          "鈴だけに頼らず、人の声・ラジオ・ホイッスルも組み合わせる。",
          "テント・小屋に入ってくる・テント内で襲われるのは捕食的な攻撃のサイン。死んだふりより反撃が生存戦略。",
          "夕方の下山で時間が間に合わないなら、その場でビバークも選択肢。",
        ]}
        footer="夜のクマ対策の核は「予防」。明け方・夕方・夜の山行をできるだけ控えることが大切です。"
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：クマの活動時間帯・スプレーの使い方・防御姿勢を環境省のマニュアルに合わせて直し、裏付けの取れない数字や言い切りを削りました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：スプレーの射程を「5m 程度の製品が多い」としていた記述を、ほかの記事 (推奨は噴射距離 7.5m 程度以上) と矛盾しない表現に改めました。</p>
    </ArticleShell>
  );
}
