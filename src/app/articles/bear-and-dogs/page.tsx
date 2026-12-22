import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-and-dogs")!;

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
        <strong>結論</strong>: 犬の役割は 3 種類に整理できます。
        <strong>家庭の番犬</strong>は「警報装置」、<strong>熊狩り猟犬</strong>は「狩猟補助」、
        <strong>ベアドッグ</strong>は「追払い専門」。
        家庭飼育で安全に効果を得たいなら、犬を「攻撃手段」ではなく「早期警報装置」として扱うのが現実解です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            犬の役割は3種類。<strong>家庭犬=警報装置／猟犬=狩猟補助／ベアドッグ=追払い専門</strong>。
          </>,
          <>
            <strong>「犬を飼えばクマよけ」は誤解</strong>。攻撃手段にはならない。
          </>,
          <>
            家庭では犬を<strong>「早期警報装置」</strong>として扱うのが現実解。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "myth", title: "「犬を飼えばクマよけ」の誤解" },
          { id: "watchdog", title: "番犬としての家庭犬" },
          { id: "hunting", title: "熊狩り猟犬の歴史と現状" },
          { id: "beardog", title: "ベアドッグ（カレリアン）の仕組み" },
          { id: "hiking", title: "犬連れ登山と遭遇リスク" },
          { id: "recommend", title: "実用的な使い方の推奨" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="myth">「犬を飼えばクマよけ」の誤解</h2>
      <p>
        ホームセンターやネット記事で「クマよけには犬」という言説をよく見かけますが、
        実態はかなり複雑です。<strong>犬の存在自体がクマを遠ざける効果は限定的</strong>で、
        条件次第ではむしろリスクを高める場合もあります。
      </p>
      <ul>
        <li>
          <strong>条件付きで有効</strong>: 中型〜大型犬が屋外で吠える環境では、クマが警戒して近寄りにくくなる可能性はあるが、確かなデータは乏しい
        </li>
        <li>
          <strong>条件付きで逆効果</strong>: 小型犬や繋ぎ犬は、クマを刺激すると逃げ場がなく襲われるおそれがある
        </li>
        <li>
          <strong>個体差が大きい</strong>: 同じ犬種でも臆病な個体は吠えずに隠れてしまうことがある
        </li>
        <li>
          <strong>人里に慣れたクマには効きにくい</strong>: 人の生活圏に慣れた個体は、犬が吠えても立ち去らないことがある
        </li>
      </ul>
      <p>
        北米で犬が関わったクマとのトラブル 326 件を分析した研究では、犬が飼い主にクマの存在を知らせたのは 9.2% にとどまり、
        同じ人数のグループで比べると、犬を連れているほうがクマとのトラブルが起きる見込みは 2 倍以上でした（Smith ら 2026、Journal of Wildlife Management）。
        犬がいればクマが来ない、と考えるのは危険です。
      </p>

      <h2 id="watchdog">番犬としての家庭犬</h2>
      <p>
        家庭で飼う犬の最も現実的な役割は <strong>「早期警報装置」</strong>です。
        人間より先に匂い・物音を察知し、吠えて知らせてくれる。
        クマと闘わせるのではなく、住人がクマに気づくための時間を稼ぐと考えるのが安全です。
      </p>
      <h3>番犬として効果が出やすい条件</h3>
      <ul>
        <li>屋外飼育（小屋・庭）で警戒範囲が広い</li>
        <li>夜間も外にいて吠える環境</li>
        <li>中型以上で声が大きい犬種（甲斐犬・北海道犬・秋田犬など）</li>
        <li>家屋の周囲に十分な視界がある</li>
      </ul>
      <h3>注意点</h3>
      <ul>
        <li>
          <strong>繋ぎっぱなしの犬は逃げられない</strong> — クマが寄ってきた場合、犬が犠牲になるリスクが高い
        </li>
        <li>
          <strong>ドッグフードが新たな誘引源になる</strong> — 屋外保管は厳禁、密閉ストッカーへ
        </li>
        <li>
          <strong>近隣への騒音問題</strong> — 過度に吠える犬は別の問題を生む
        </li>
      </ul>
      <p>
        家屋全体の対策として、犬を含めた多層防御を組むのが効果的です。詳細は{" "}
        <Link href="/articles/home-protection">住宅周辺のクマ対策</Link>
        を参照してください。
      </p>

      <h2 id="hunting">熊狩り猟犬の歴史と現状</h2>
      <p>
        日本の伝統的な熊狩りでは、東北のマタギの猟犬（<strong>マタギ犬</strong>）をはじめ、日本犬系の猟犬が使われてきました。
        猟犬はクマを見つけて吠え、その場に足止めして、猟師の射撃を補助します。
      </p>
      <h3>熊狩り猟犬の役割</h3>
      <ul>
        <li>クマを追跡（足跡・匂いで追う）</li>
        <li>クマを足止めする（吠えてその場にとどめる）</li>
      </ul>
      <h3>現代の課題</h3>
      <ul>
        <li>
          <strong>狩猟者の高齢化・減少</strong> — 1975 年度に約 52 万人いた狩猟免許所持者は 2021 年度に約 21 万人（環境省）。優秀な熊犬を育てる猟師自体が減っている
        </li>
        <li>
          <strong>事故リスク</strong> — 猟犬がクマに反撃されて死傷することがある
        </li>
        <li>
          <strong>素人には難しい</strong> — 訓練には数年単位の経験と知識が必要
        </li>
      </ul>
      <p>
        熊狩り猟犬は「持っていれば家庭で使える」装備ではなく、
        伝統猟の専門家集団の技術として理解すべきです。
      </p>

      <h2 id="beardog">ベアドッグ（カレリアン）の仕組み</h2>
      <p>
        北米などのクマ管理の現場で使われているのが <strong>「カレリアン・ベアドッグ」</strong>です。
        フィンランドで繁殖されてきた狩猟犬を、米国のウィンド・リバー・ベア・インスティテュート（WRBI）が
        専門に訓練し、野生動物の管理機関などと組んで運用しています。日本では <strong>軽井沢のピッキオ</strong>が
        2004 年に WRBI から導入し、運用を続けています。
      </p>
      <h3>ベアドッグの基本的な働き</h3>
      <ol>
        <li>クマを発見すると激しく吠えて威嚇</li>
        <li>クマが逃げ始めるまで追跡（深追いはしない）</li>
        <li>クマに「人間の側は危険」という学習を植え付ける</li>
        <li>ハンドラーが指示で呼び戻し、過剰な追跡を防ぐ</li>
      </ol>
      <p>
        ポイントは「殺さない・捕まえない・教育する」こと。
        殺処分しないで人里への侵入を抑制する <strong>「非致死的管理（non-lethal management）」</strong>
        の手法の一つです。
      </p>
      <h3>日本での運用</h3>
      <ul>
        <li>軽井沢町（ピッキオ）— 2004 年に導入。町の総合的なクマ対策の中で、夜間の追い払いなどに使われている</li>
        <li>国内で活動している個体はごく少数</li>
        <li>ハンドラーと犬の育成には 5 年単位の時間がかかる（環境省「クマ類の出没対応マニュアル」）</li>
      </ul>
      <p>
        ベアドッグは <strong>専門ハンドラーとセット</strong>で初めて機能する装備であり、
        個人で導入して家庭で使うものではありません。
        詳細は{" "}
        <Link href="/articles/bear-detection-ai">クマ検知 AI とは</Link>
        の比較表もご参照ください。
      </p>

      <h2 id="hiking">犬連れ登山と遭遇リスク</h2>
      <p>
        登山・トレッキングで犬を連れる場合は、注意が逆方向に働きます。
        北米で犬が関わったクマとのトラブル 326 件を分析した研究では、犬がきっかけになったものが 54%、
        <strong>リードなしの犬が関わった件数はリードありの約 6 倍</strong>で、
        クマを飼い主のところへ連れ戻したのはリードなしの犬だけでした（Smith ら 2026、Journal of Wildlife Management）。
      </p>
      <h3>なぜリスクが上がるか</h3>
      <ol>
        <li>犬が興奮してクマを追いかける</li>
        <li>クマが反撃して犬を追う</li>
        <li>逃げた犬が飼い主のところへ戻ってくる</li>
        <li>クマも一緒に飼い主のところへ到達</li>
      </ol>
      <h3>犬連れ登山の注意点</h3>
      <ul>
        <li>
          <strong>リードは必須</strong> — 離した瞬間に上記シナリオが発動
        </li>
        <li>
          <strong>クマよけスプレーはすぐ取り出せる位置に携帯</strong> — 犬を追ってきたクマにも使えるように
        </li>
        <li>
          <strong>クマが多いエリアは犬連れを避ける</strong> — 自分と犬の両方を守る判断
        </li>
        <li>
          <strong>母グマ・仔グマと遭遇したら絶対に犬を放さない</strong> — 最悪のシナリオを誘発
        </li>
      </ul>
      <p>
        トレッキング全般の注意は{" "}
        <Link href="/articles/trail-running">トレラン・登山中のクマ対策</Link>
        を参照してください。
      </p>

      <h2 id="recommend">実用的な使い方の推奨</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">用途</th>
              <th className="px-3 py-2 text-left">推奨</th>
              <th className="px-3 py-2 text-left">理由</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            <tr className="bg-green-50/40">
              <td className="px-3 py-2 font-semibold">家屋の早期警報</td>
              <td className="px-3 py-2 text-green-700">○ 推奨</td>
              <td className="px-3 py-2 text-stone-600">
                屋外飼育の中型犬は人間より早く気づくことがある。ただし犬の警報だけを当てにしない
              </td>
            </tr>
            <tr className="bg-stone-50/40">
              <td className="px-3 py-2 font-semibold">畑・果樹園の見張り</td>
              <td className="px-3 py-2 text-stone-600">△ 条件付き</td>
              <td className="px-3 py-2 text-stone-600">
                電気柵など他の対策との併用が前提。犬だけでは犬が襲われるおそれがある
              </td>
            </tr>
            <tr className="bg-stone-50/40">
              <td className="px-3 py-2 font-semibold">登山・トレッキング</td>
              <td className="px-3 py-2 text-stone-600">△ 条件付き</td>
              <td className="px-3 py-2 text-stone-600">
                リードなしの犬連れはクマとのトラブルが増える。連れて行くならリード必須で、クマの多い山域は避ける
              </td>
            </tr>
            <tr className="bg-red-50/40">
              <td className="px-3 py-2 font-semibold">熊狩り（素人）</td>
              <td className="px-3 py-2 text-red-700">✕ 危険</td>
              <td className="px-3 py-2 text-stone-600">
                熟練猟師の専門技術。素人が真似すると犬も人も危険
              </td>
            </tr>
            <tr className="bg-amber-50/40">
              <td className="px-3 py-2 font-semibold">自治体の追払い事業</td>
              <td className="px-3 py-2 text-amber-700">◎ 専門ハンドラー前提で有効</td>
              <td className="px-3 py-2 text-stone-600">
                ベアドッグ + ハンドラーは非致死的管理の手段の一つ
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ArticleFaq
        items={[
          {
            q: "ベアドッグを個人で飼うことはできますか?",
            a: "技術的には可能ですが、推奨されません。訓練には専門ハンドラーが数年単位で関わる必要があり、家庭での日常管理も困難です。日本国内で活動している個体はごく少数で、入手も極めて困難です。",
            aText:
              "個人飼育は可能だが非推奨。訓練に数年・専門ハンドラーが必要。国内ではごく少数で入手も困難。",
          },
          {
            q: "小型犬でもクマよけになりますか?",
            a: "「早期警報」としての効果は期待できますが、クマを追い払う効果は期待できません。むしろ刺激してクマを攻撃に誘発するリスクもあるため、室内飼育を推奨します。",
            aText:
              "小型犬は警報役まで。追い払う効果は期待できない。刺激でクマを誘発するリスクあり。室内飼育推奨。",
          },
          {
            q: "犬連れで登山するとき、クマ鈴は必要ですか?",
            a: (
              <>
                必要です。犬の声をクマよけとして当てにしないでください。クマ鈴を首輪に付けるか、登山者自身が携帯してください。詳細は{" "}
                <Link href="/articles/bear-bell">クマ鈴の効果と使い方</Link>
                を参照してください。
              </>
            ),
            aText:
              "必要。犬の鳴き声をクマよけとして当てにしない。首輪に鈴または登山者が携帯。",
          },
          {
            q: "夜中に犬が吠えたらクマがいる可能性はありますか?",
            a: "あります。クマは基本的に昼行性ですが、人の生活圏に近づくときは早朝や夕方に動くことが多く、秋は夜間の活動も増えます。夜間の異常な吠え方は要警戒です。タヌキ・イノシシや人の可能性もありますが、確かめに外へ出ず、屋内から家の周りの明かりを点けて様子を見てください。クマの姿や痕跡があれば市町村や警察に連絡してください。",
            aText:
              "可能性あり。夜間の異常な吠え方は要警戒。外に出ず屋内から明かりを点けて確認し、クマの姿や痕跡があれば市町村や警察に連絡。",
          },
          {
            q: "近所の犬がよく吠えるからクマは来ないと聞きました",
            a: "完全には信用できません。人の生活圏に慣れた「アーバン・ベア」は、犬が吠えても立ち去らないことがあります。犬がいるエリアでも電気柵・誘引物管理など多層対策が必要です。",
            aText:
              "完全には信用できない。生活圏に慣れたアーバン・ベアは犬が吠えても立ち去らないことがある。電気柵・誘引物管理など多層対策が必要。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：確認できない研究の引用や数字を、実在する研究と公的資料の内容に改め、夜に犬が吠えたときの対応を「外に出ず屋内から確認して連絡する」に直しました。</p>
    </ArticleShell>
  );
}
