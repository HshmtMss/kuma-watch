import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("repellent-comparison")!;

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
        <strong>結論</strong>: クマよけグッズは <strong>4 つの軸</strong>で評価するのが現実的です。
        ①ケース別の有効性、②学術的エビデンスの強さ、③コスト対効果、④誤用リスク。
        本記事はスプレー・鈴・ホーン・ラジオ・ライト・電気柵・忌避剤を横断比較し、
        「何にいくら投資するか」の判断材料を提供します。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            クマよけグッズは<strong>有効性・エビデンス・コスト・誤用リスクの4軸</strong>で選ぶ。
          </>,
          <>
            <strong>遭遇直前はスプレーが最強</strong>。接近防止は鈴・ホーン、農地・家屋は電気柵。
          </>,
          <>
            万能な1つはない。<strong>用途別に「何にいくら投資するか」</strong>を判断する。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "framework", title: "比較フレームワーク" },
          { id: "table", title: "総合比較表" },
          { id: "spray", title: "クマスプレー" },
          { id: "bell", title: "クマ鈴・ホーン" },
          { id: "radio", title: "ラジオ・人声" },
          { id: "light", title: "センサーライト" },
          { id: "fence", title: "電気柵" },
          { id: "chemical", title: "忌避剤・忌避テープ" },
          { id: "scenario", title: "シナリオ別おすすめ構成" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="framework">比較フレームワーク</h2>
      <p>
        市販のクマよけ製品は、効果の有無を単独で論じても意味がありません。
        「どんな場面で誰が何を防ぎたいか」によって最適解は変わります。
        本記事では以下の 4 軸で評価します。
      </p>
      <ul>
        <li>
          <strong>ケース別の有効性</strong>: 遭遇直前 / 接近防止 / 家屋防御 / 農地防御 など、適用場面の絞り込み
        </li>
        <li>
          <strong>エビデンスの強さ</strong>: 査読論文・行政検証データの有無
        </li>
        <li>
          <strong>コスト対効果</strong>: 初期投資と年間ランニング
        </li>
        <li>
          <strong>誤用リスク</strong>: 間違った使い方をした場合の危険度
        </li>
      </ul>

      <h2 id="table">総合比較表</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">製品</th>
              <th className="px-3 py-2 text-left">主用途</th>
              <th className="px-3 py-2 text-left">有効性</th>
              <th className="px-3 py-2 text-left">エビデンス</th>
              <th className="px-3 py-2 text-left">初期費用（目安）</th>
              <th className="px-3 py-2 text-left">誤用リスク</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            <tr>
              <td className="px-3 py-2 font-semibold">クマスプレー</td>
              <td className="px-3 py-2">遭遇直前の撃退</td>
              <td className="px-3 py-2 text-green-700 font-bold">◎</td>
              <td className="px-3 py-2 text-green-700">強（北米実証）</td>
              <td className="px-3 py-2 tabular-nums">1〜2.5 万円程度</td>
              <td className="px-3 py-2 text-amber-700">中（風向き・誤射）</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">クマ鈴</td>
              <td className="px-3 py-2">接近防止（登山）</td>
              <td className="px-3 py-2 text-amber-700">△</td>
              <td className="px-3 py-2 text-amber-700">弱〜中</td>
              <td className="px-3 py-2 tabular-nums">500〜3,000 円</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">エアホーン</td>
              <td className="px-3 py-2">遭遇直前の威嚇</td>
              <td className="px-3 py-2 text-amber-700">△</td>
              <td className="px-3 py-2 text-amber-700">弱</td>
              <td className="px-3 py-2 tabular-nums">2,000〜4,000 円</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">携帯ラジオ</td>
              <td className="px-3 py-2">接近防止（作業中）</td>
              <td className="px-3 py-2 text-amber-700">△</td>
              <td className="px-3 py-2 text-amber-700">弱</td>
              <td className="px-3 py-2 tabular-nums">3,000〜8,000 円</td>
              <td className="px-3 py-2 text-green-700">低（騒音問題のみ）</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">センサーライト</td>
              <td className="px-3 py-2">家屋接近防止</td>
              <td className="px-3 py-2 text-amber-700">△〜○</td>
              <td className="px-3 py-2 text-amber-700">弱〜中</td>
              <td className="px-3 py-2 tabular-nums">3,000〜15,000 円</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">電気柵</td>
              <td className="px-3 py-2">農地・養蜂・家屋</td>
              <td className="px-3 py-2 text-green-700 font-bold">◎</td>
              <td className="px-3 py-2 text-green-700">強（自治体検証）</td>
              <td className="px-3 py-2 tabular-nums">数万円〜（面積次第）</td>
              <td className="px-3 py-2 text-amber-700">中（電圧不足）</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">忌避剤・テープ</td>
              <td className="px-3 py-2">家屋周辺・畑</td>
              <td className="px-3 py-2 text-red-700">×〜△</td>
              <td className="px-3 py-2 text-red-700">弱（再現性低い）</td>
              <td className="px-3 py-2 tabular-nums">1,000〜10,000 円</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="spray">クマスプレー — 最強の遭遇直前装備</h2>
      <p>
        北米でのデータでは、クマスプレーを使った場面の<strong>約 9 割</strong>でクマの行動が止まり、使った人の約 98% はけがをしなかったと報告されています（Smith et al. 2008）。
        環境省のマニュアルでも、入山時の携帯が推奨されています。
      </p>
      <ul>
        <li><strong>噴射距離</strong>: 7.5m 程度以上のものを選ぶ（環境省の推奨要件）</li>
        <li><strong>噴射時間</strong>: 6 秒程度以上のものを選ぶ。使うときは 1〜3 秒程度ずつ噴射し、クマが戻ってきたときのために残す</li>
        <li><strong>刺激成分（CRC）</strong>: 1.0〜2.0% 程度。容量（g）の大きさは選ぶ基準にならない</li>
        <li><strong>携帯場所</strong>: すぐ取り出せる位置に（ホルスターなど）。リュック内では間に合わない</li>
      </ul>
      <p>
        詳細は{" "}
        <Link href="/articles/bear-spray">クマスプレー完全ガイド</Link>
        を参照。航空機での持ち込み制限は{" "}
        <Link href="/articles/spray-travel">クマスプレーの持ち運び</Link>
        にまとめています。
      </p>

      <h2 id="bell">クマ鈴・ホーン — 接近防止の心理的安全</h2>
      <p>
        クマ鈴は、音で人の存在をクマに知らせ、<strong>突発的な遭遇を避けるための装備</strong>です。
        環境省のマニュアルでも入山時の携帯が勧められていますが、
        <strong>過信せず、常に周囲に気を配る</strong>ことが前提とされています。
      </p>
      <ul>
        <li>
          効きにくい場面: 沢・川沿い（水音で音がかき消される）、座ったり立ち止まったりしての作業中（鈴が鳴らない）
        </li>
        <li>
          推奨: 鈴 + 大声・拍手・複数人での移動の併用
        </li>
      </ul>
      <p>
        詳細は{" "}
        <Link href="/articles/bear-bell">クマ鈴の効果と使い方</Link>
        を参照。
      </p>

      <h2 id="radio">ラジオ・人声 — 山仕事・農作業向け</h2>
      <p>
        農作業・林業作業中はラジオを大音量で流す慣習があります。
        環境省のマニュアルでも、庭仕事や農作業のときはラジオなどで音を出して人の存在を知らせることが勧められています。
        一方で、近隣との騒音トラブルや、自然環境保全の観点で議論があります。
      </p>
      <ul>
        <li>有効性: 人の声で「人の存在」を伝えられる。ただし沢の音などでかき消されることがある</li>
        <li>適用場面: 農作業・林業・キャンプ・果樹園作業</li>
        <li>注意: 国立公園・登山道では他の利用者・野生動物への配慮を</li>
      </ul>

      <h2 id="light">センサーライト — 家屋接近防止</h2>
      <p>
        家屋・倉庫・畜舎の周辺に設置する照明は、暗闇でクマを早く見つけるのに役立ちます（環境省のマニュアルでも勧められています）。
        ただし、光で追い払う効果は、最初は警戒しても慣れると無視されるようになるため、過信は禁物です。
      </p>
      <ul>
        <li>推奨: 複数台で多方向をカバー</li>
        <li>注意: 単独使用では効果が逓減。電気柵・誘引物管理と組み合わせ</li>
      </ul>

      <h2 id="fence">電気柵 — 農地・養蜂・家屋の決定打</h2>
      <p>
        電気柵は <strong>農業・養蜂・家屋防御の最有力手段</strong>です。
        自治体の被害対策補助金の対象になる場合が多く、初期投資はかかりますが、適切に維持すれば高い効果が期待できます。
      </p>
      <ul>
        <li>クマ向けの電圧の目安: <strong>5,000〜8,000V</strong>（岩手県の点検項目。稼働中も 4,000V 以上を保つ）</li>
        <li>段数: 3〜4 段（1 段目は地面から 20cm 以下、以降 20cm 間隔。環境省マニュアル）。昼夜を問わず通電する</li>
        <li>給電: ソーラー or バッテリー or AC</li>
        <li>注意: 電圧が保たれていないと効果は大きく落ち、「柵は通れるもの」とクマに覚えさせるおそれもある。導入したら定期的にテスターで電圧を確認</li>
      </ul>
      <p>
        詳細は{" "}
        <Link href="/articles/electric-fence">電気柵の設計と運用</Link>
        を参照。果樹園・養蜂・水田での品目別仕様は{" "}
        <Link href="/articles/bear-agriculture">クマと農業</Link>
        にまとめています。
      </p>

      <h2 id="chemical">忌避剤・忌避テープ — エビデンスは弱い</h2>
      <p>
        ホームセンターやネットで売られる忌避剤・忌避テープの多くは、
        <strong>再現性のある効果が確認されていません</strong>。
        コストは安いものの、これだけに頼るのは危険です。
      </p>
      <ul>
        <li>木酢液・唐辛子スプレー: 効果はあっても一時的</li>
        <li>狼の尿・天敵の匂い: 最初は警戒しても、慣れると効かなくなる</li>
        <li>忌避テープ: 慣れると無視される</li>
      </ul>
      <p>
        これらは「補助的な使用」に留め、メイン対策は電気柵 + 誘引物管理に投資すべきです。
      </p>

      <h2 id="scenario">シナリオ別おすすめ構成</h2>
      <h3>登山・トレッキング</h3>
      <ul>
        <li>必須: クマスプレー（ホルスター付き）</li>
        <li>推奨: クマ鈴 + ホイッスル + ヘッドランプ</li>
        <li>合計目安: 約 1.5〜3 万円（スプレーの価格で大きく変わる）</li>
      </ul>

      <h3>農業従事者（果樹園・畑）</h3>
      <ul>
        <li>必須: 電気柵（5,000V 以上、地域の手引きに沿った段数・高さ）</li>
        <li>推奨: 誘引物管理（落果・残渣処理）+ クマスプレー</li>
        <li>合計目安: 囲う面積で大きく変わる（補助金活用で実質負担減）</li>
      </ul>

      <h3>家屋防御（山間部の住宅）</h3>
      <ul>
        <li>必須: 誘引物管理（ゴミ密閉・コンポストに肉や魚、果物を入れない）+ 柿・栗の実を放置しない（収穫・不要な木の伐採）</li>
        <li>推奨: センサーライト。家庭菜園や果樹を囲うなら電気柵も</li>
        <li>緊急時: クマスプレー（自宅にも 1 本）</li>
        <li>合計目安: 設備の規模で大きく変わる</li>
      </ul>

      <h3>キャンプ・釣り</h3>
      <ul>
        <li>必須: クマスプレー + ベアキャニスター（食料容器）</li>
        <li>推奨: クマ鈴 + ホイッスル + 複数人での行動</li>
        <li>合計目安: 約 3〜5 万円（ベアキャニスターが 1.5 万円前後から）</li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "1 つだけ買うなら何を選べばいいですか?",
            a: "登山・トレッキングならクマスプレー一択。農業ならまず電気柵。家屋防御なら誘引物管理（ゴミ・果樹）が最優先で、これは費用ゼロでも始められます。",
            aText:
              "登山＝クマスプレー一択。農業＝電気柵。家屋＝誘引物管理（費用ゼロでも始められる）。",
          },
          {
            q: "100 円ショップのクマよけグッズは効きますか?",
            a: "クマ鈴・ホイッスルなら、音で人の存在を知らせるという役割は果たせます。一方、クマスプレーや電気柵は、成分の濃さや噴射距離、電圧が足りないと効果が大きく落ちます。スプレーは環境省の推奨要件 (噴射距離 7.5m 程度以上・噴射時間 6 秒程度以上など) を満たすか、電気柵はクマに必要な電圧を出せるかを確かめて選んでください。",
            aText:
              "鈴・ホイッスルは音で人の存在を知らせる役割は果たせます。スプレーと電気柵は成分・噴射距離・電圧が足りないと効果が大きく落ちるため、環境省の推奨要件やクマ向けの電圧を満たすか確かめて選んでください。",
          },
          {
            q: "電気柵を導入すると本当に被害が減りますか?",
            a: "適切な電圧・段数・通電状態を維持すれば、被害は大きく減ることが期待できます。設置後に被害が大きく減ったという自治体の報告も多くあります。ただし「電圧不足」「破損放置」では学習されて逆効果になる場合もあるため、定期的なテスターでの電圧確認が必須です。",
            aText:
              "適切に維持すれば被害が大きく減った報告が多い。ただし電圧不足・破損放置は逆効果。定期的にテスターで電圧確認必須。",
          },
          {
            q: "スプレーと猟銃、どちらが安全ですか?",
            a: "北米の調査では、クマスプレーを使った人の約 98% がけがをしなかったと報告されています（Smith et al. 2008）。銃の有効率は別の調査で長銃 76%・拳銃 84% でした（Smith et al. 2012）。調査が別なので単純比較はできませんが、日本では許可のない人は銃を持てないので、登山・トレッキングではクマスプレーが事実上の最有力装備です。",
            aText:
              "スプレー使用者の約 98% が無傷（Smith et al. 2008）。銃は長銃 76%・拳銃 84%（Smith et al. 2012・別調査）。日本では許可のない人は銃を持てず、スプレーが事実上の最有力装備。",
          },
          {
            q: "電気柵の補助金はどこに相談すればいいですか?",
            a: (
              <>
                市町村役場の <strong>農林課・産業振興課</strong>に相談。多くの自治体で電気柵・防護柵の設置に使える補助があります（補助の割合や条件は自治体・事業によって異なります）。詳細は{" "}
                <Link href="/articles/bear-agriculture">クマと農業</Link>
                の補助金セクションを参照してください。
              </>
            ),
            aText:
              "市町村役場の農林課・産業振興課に相談。多くの自治体で電気柵設置の補助あり（割合・条件は自治体による）。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：環境省のマニュアルや県の手引きと照らし合わせ、電気柵の段数・高さや電圧の注意、スプレーの噴射の仕方、製品の価格の目安などを修正し、裏付けの取れない記述を弱めました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：安価なセンサーライトを危険とした根拠のない記述を削り、スプレーと電気柵の選び方を環境省の推奨要件に沿って書き直しました。</p>
    </ArticleShell>
  );
}
