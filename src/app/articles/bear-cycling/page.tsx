import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-cycling")!;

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
        <strong>結論</strong>: 自転車は徒歩より速度が高いため
        <strong>クマ鈴の警告効果が薄れ、急ブレーキで転倒すると至近距離になる</strong>
        という特有のリスクがある。低速 (登り・砂利) では音と視認、
        中速 (一般道) では事前情報と回避ルート、
        高速 (下り) では「クマに気付かれていない前提」で速度制御がポイント。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            自転車は速度が高く<strong>鈴の警告効果が薄れ、急ブレーキ転倒で至近距離</strong>になる特有リスク。
          </>,
          <>
            <strong>低速=音と視認／中速=事前情報と回避ルート／高速(下り)=速度制御</strong>。
          </>,
          <>
            下りは<strong>「クマに気付かれていない前提」</strong>で速度をコントロールする。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-different", title: "なぜ自転車は徒歩と違うのか" },
          { id: "low-speed", title: "低速域 (〜15km/h) — 登り・砂利路" },
          { id: "mid-speed", title: "中速域 (15〜30km/h) — 一般道・林道" },
          { id: "high-speed", title: "高速域 (30km/h〜) — 下り" },
          { id: "gear", title: "サイクリスト向け装備" },
          { id: "scenario", title: "遭遇したらどうする" },
          { id: "route", title: "ルート計画 — 出没情報の確認" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-different">なぜ自転車は徒歩と違うのか</h2>
      <p>
        徒歩向けのクマ対策と自転車のそれは、いくつかの点で大きく異なります。
      </p>
      <ul>
        <li>
          <strong>速度が速い</strong>: 走行音 (タイヤ・ペダル) はあっても、人の存在を遠くから知らせる「音源」としては不足。
          鈴を鳴らしても、自分の方が先に通過してしまう。
        </li>
        <li>
          <strong>気付いてからの余裕が短い</strong>: 速度が高いぶん、
          見通しの悪いコーナーの先にクマがいても、気付いてから近づくまでの時間が徒歩より短い。
        </li>
        <li>
          <strong>急停止が危険</strong>: 急ブレーキで転倒する可能性。多くの自転車には ABS がなく、
          パニックブレーキで前転して頭部を路面に打つリスクがある。
        </li>
        <li>
          <strong>装備の制限</strong>: ザックを背負わず・サドルバッグ運用の人は、
          クマよけスプレーを持ち運ぶスペースが限られる。
        </li>
      </ul>

      <h2 id="low-speed">低速域 (〜15km/h) — 登り・砂利路・グラベル</h2>
      <p>
        低速時はクマ鈴・声出し・ベルの<strong>音による事前警告</strong>が有効。
        徒歩と同じく、人の存在を早めに知らせて遭遇自体を回避する戦略を取ります。
      </p>
      <ul>
        <li>ヘルメットに小型のクマ鈴を装着、または前カゴ・ハンドルバーに大型鈴</li>
        <li>登り区間は遠くまで届く声出し (「ホイホイ」など) を併用</li>
        <li>コーナー手前ではベルを鳴らす習慣を</li>
        <li>砂利路 (グラベル) では十分に速度を落とし、見通しの悪い場所では自転車を降りて押して進む</li>
      </ul>

      <h2 id="mid-speed">中速域 (15〜30km/h) — 一般道・林道</h2>
      <p>
        中速域では、クマ鈴の効果は限定的。
        <strong>「ここはクマが出る区間」と事前に知っているか</strong>が安全度を決めます。
      </p>
      <ul>
        <li>
          出発前に <Link href="/place" className="text-blue-700 underline">都道府県別マップ</Link>
          または <Link href="/spot" className="text-blue-700 underline">観光地・登山口マップ</Link>
          で出没履歴を確認
        </li>
        <li>林道・峠道は、クマが活発になる<strong>明け方と夕方</strong>を避ける</li>
        <li>視界の悪い区間は減速して進む。コーナー手前で先まで見えなければ徒歩で押し進む</li>
        <li>単独走行を避け、複数人で隊列を組む。先頭・最後尾に明確な音源</li>
      </ul>

      <h2 id="high-speed">高速域 (30km/h〜) — 下り</h2>
      <p>
        下りは反応時間が極端に短くなります。速度が速いぶん、クマが人に気付く前に近づいてしまいます。
        <strong>「クマに気付かれていない」前提で走る</strong>ことが第一。次の 3 つを徹底:
      </p>
      <ul>
        <li>
          <strong>速度制御</strong>: 視界の届く範囲で止まれる速度に抑える。
          見通しの悪い区間では特に速度を落とす
        </li>
        <li>
          <strong>ブレーキ操作</strong>: 急ブレーキは前転リスク大。
          下りで遭遇したら、まず減速 → 自転車を盾にできる位置で停車 → 後退
        </li>
        <li>
          <strong>意図的に音を出す</strong>: 下りは風切り音で自分の鈴やベルの音が聞こえにくい。
          見通しの悪いコーナー手前ではベル・声で知らせる。走行音の小さい電動アシスト車も同様
        </li>
      </ul>

      <h2 id="gear">サイクリスト向け装備</h2>
      <ul>
        <li>
          <strong>クマ鈴</strong>: ヘルメット・ハンドル・サドルバッグへの後付け可能なクリップタイプ。
          振動でしっかり鳴る金属製を選ぶ。詳しくは{" "}
          <Link href="/articles/bear-bell">クマ鈴は効くのか</Link>
        </li>
        <li>
          <strong>大音量ベル</strong>: 音の大きいベルを装着。
          コーナー手前で 1 度鳴らす癖をつける
        </li>
        <li>
          <strong>クマよけスプレー</strong>: 自転車ではなく体に身に着け、すぐ取り出せるようにする
          (自転車に付けたままだと、降りて離れるときに手元にない)。
          容量ではなく、噴射距離 7.5m 程度以上・噴射時間 6 秒程度以上を目安に選ぶ (環境省の推奨要件)。
          飛行機輪行は不可 (<Link href="/articles/spray-travel">スプレーの持ち運びルール</Link>)
        </li>
        <li>
          <strong>ヘッドライト</strong>: 明け方・夕方の走行は明るいライトで視界を確保
        </li>
        <li>
          <strong>スマートフォン・通信機器</strong>: 山間部の林道は圏外が多いので、
          GPS 単独で動くアプリ (YAMAP・ヤマレコ) と組み合わせる
        </li>
      </ul>

      <h2 id="scenario">遭遇したらどうする</h2>
      <ol>
        <li>
          <strong>急ブレーキは禁物</strong>。徐々に減速して停車。
          自転車を盾にして体の前に出す (クマと自分の間に車体)
        </li>
        <li>
          背を向けず、クマを見ながらゆっくり<strong>離れる</strong>。
          自転車を押しながら、横道・分岐があれば迂回する
        </li>
        <li>
          走って逃げると<strong>追跡本能を刺激する</strong>。
          ペダルを踏みたくなる衝動を抑え、徒歩相当の速度で離脱
        </li>
        <li>
          突進してきたらクマよけスプレー。5〜10m 程度の距離で顔 (目・鼻) に向けて 1〜3 秒程度ずつ噴射
        </li>
        <li>
          接触が避けられなければ、うつ伏せになり両手で首の後ろを守る防御姿勢 (リュックは背負ったまま)。
          つけ回されたうえでの攻撃や、伏せても攻撃が続く場合は、顔や鼻を狙って反撃するよう米国立公園局 (NPS) は案内している。詳しくは{" "}
          <Link href="/articles/bluff-charge">ブラフチャージへの対応</Link>{" "}
          /{" "}
          <Link href="/articles/playing-dead">死んだふりの正しい方法</Link>
        </li>
      </ol>

      <h2 id="route">ルート計画 — 出没情報の確認</h2>
      <p>
        サイクリングコースは登山道より広範囲なので、出発前のルート全体の出没確認が重要です。
      </p>
      <ul>
        <li>
          <Link href="/place" className="text-blue-700 underline">都道府県別マップ</Link>
          で通過予定の県・市町村の警戒レベルをまとめてチェック
        </li>
        <li>
          通過予定の<Link href="/spot" className="text-blue-700 underline">観光地・峠</Link>
          ページで周辺 10km の出没傾向を確認
        </li>
        <li>
          山菜採りの時期や、冬眠前に大食いする秋は林道で特に注意
        </li>
        <li>
          ブルベ (長距離を走る認定イベント) などの長距離ライドでは、
          出没の多い区間を避けられる代わりのルートを 1 つ用意しておく
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "電動アシスト自転車・E-MTB は静かでクマに気付かれにくい？",
            a: "モーター音は小さく、静かに近づくことになるので、クマに気付かれにくいと考えて行動しましょう。クマ鈴・ベルでの意図的な音出しを必ず行ってください。",
            aText: "モーター音は小さく、静かに近づくことになるので、クマに気付かれにくいと考えて行動しましょう。クマ鈴・ベルでの意図的な音出しを必ず行ってください。",
          },
          {
            q: "ロードバイクのドロップハンドルでベルは不格好。代替は？",
            a: "ハンドルに巻き付けて付けるリング型など、ドロップハンドルでも目立ちにくい小型ベルがあります。ヘルメットに付けるクマ鈴もスマート。",
            aText: "ハンドルに巻き付けて付けるリング型など、ドロップハンドルでも目立ちにくい小型ベルがあります。ヘルメットに付けるクマ鈴もスマート。",
          },
          {
            q: "子どもとファミリーサイクリング、何に気をつける？",
            a: "子どもは驚くと走り出したり、急ブレーキで転んだりしやすいので、遭遇時の動き方を事前に教えておきましょう。林道・砂利路は避けて舗装路に。隊列の真ん中に子どもを配置し、保護者が前後を挟む。",
            aText: "子どもは驚くと走り出したり、急ブレーキで転んだりしやすいので、遭遇時の動き方を事前に教えておきましょう。林道・砂利路は避けて舗装路に。隊列の真ん中に子どもを配置し、保護者が前後を挟む。",
          },
          {
            q: "夜間のロングライド (ナイトライド) は危険？",
            a: "クマは主に昼に活動し、明け方と夕方に活発ですが、夜に動く個体もいます。暗いとクマに気付くのが遅れるので、夜は林道・峠・山間部を避けて市街地ライドに限定するのが基本。",
            aText: "クマは主に昼に活動し、明け方と夕方に活発ですが、夜に動く個体もいます。暗いとクマに気付くのが遅れるので、夜は林道・峠・山間部を避けて市街地ライドに限定するのが基本。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：クマよけスプレーは自転車ではなく体に身に着けるよう改め、噴射の目安を消費者庁の資料に合わせて「1〜3 秒程度」に直しました。反撃の記述は米国立公園局の案内であることを明記しました。</p>

      <p className="mt-6">
        <strong>関連リンク:</strong>{" "}
        <Link href="/articles/trail-running">トレラン中のクマ対策</Link> /{" "}
        <Link href="/articles/night-encounter">夜間遭遇の対処</Link> /{" "}
        <Link href="/articles/bear-spray">クマよけスプレーの選び方</Link>
      </p>
    </ArticleShell>
  );
}
