import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import ArticleHowTo from "@/components/ArticleHowTo";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-canister")!;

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
        <strong>結論</strong>: バックカントリーでクマを引き寄せる大きな要因は
        <strong>食料・調理器具・歯磨き粉などの匂い</strong>。
        対策の核は <strong>ベアキャニスター (フードコンテナ)</strong> か <strong>フードハング</strong>。
        テント内に食料を置かない・匂いを残さない・調理場所と就寝場所を離す (環境省のマニュアルはキャンプ場の配置の目安を 60m 以上、できれば 100m としている)、の 3 点で
        クマを引き寄せるリスクを減らせます。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            クマを引き寄せる大きな要因は<strong>食料・調理器具・歯磨き粉などの匂い</strong>。
          </>,
          <>
            核は<strong>ベアキャニスター（フードコンテナ）かフードハング</strong>。テント内に食料を置かない。
          </>,
          <>
            <strong>調理場所と就寝場所を離す（60m以上、できれば100m）</strong>。この3点でクマを引き寄せにくくする。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why", title: "なぜ食料管理が最重要か" },
          { id: "canister", title: "フードコンテナ (ベアキャニスター)" },
          { id: "hang", title: "フードハング (吊るし保管)" },
          { id: "pct-howto", title: "PCT方式の吊るし手順" },
          { id: "smell-list", title: "匂い管理対象リスト" },
          { id: "fail-cases", title: "よくある失敗" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why">なぜ食料管理が最重要か</h2>
      <p>
        環境省の「クマ類の出没対応マニュアル」は、残飯などの処理が不適切だとクマを誘引すると指摘し、
        キャンプ場では食料や生ゴミを屋内やフードロッカーで保管するよう求めています。
        同マニュアルでは、上高地のキャンプ場周辺でクマによるゴミ箱漁りが頻発する中、令和 2 (2020) 年度に人身被害が起きた例も紹介されています。
      </p>
      <ul>
        <li>クマの嗅覚は非常に優れている。犬より鋭いともいわれるが、何倍かという数字は推定で、実際に測った値ではない (<Link href="/articles/bear-senses">クマの感覚</Link>)</li>
        <li>ジップロック程度の密閉では匂いを防ぎきれないと考えたほうがよい</li>
        <li>ゴミや食べ物に餌付いたクマは、同じ場所に繰り返し現れることがある</li>
      </ul>

      <h2 id="canister">フードコンテナ (ベアキャニスター)</h2>
      <p>
        硬質プラスチックなどでできた密閉容器で、クマが開けにくい構造。北米の国立公園では使用義務のエリアあり。
      </p>
      <ul>
        <li>
          <strong>代表機種</strong>:
          BearVault BV450 / BV500 (透明ポリカーボネート) や Garcia Backpacker Cache、
          Wild Ideas Bearikade (軽量カーボン製)。
        </li>
        <li>
          <strong>容量</strong>:
          メーカーの目安では BV450 (約 7L) が 1 人 3〜4 日分、BV500 (約 11L) が 1 人約 1 週間分。
        </li>
        <li>
          <strong>使い方</strong>:
          食料・歯磨き粉・化粧品をすべて収納。
          就寝中はテントから離した平らな場所に置く (距離は米国の国立公園でも約 8m〜90m と公園により異なる)。
          ロープなどを結び付けない (クマに容器ごと持ち去られる)。
        </li>
        <li>
          <strong>注意</strong>:
          川縁・崖際に置かない (転がって紛失)。匂いの強い容器は外側も拭く。
        </li>
      </ul>

      <h2 id="hang">フードハング (吊るし保管)</h2>
      <p>
        ロープで木に吊るす方式。コンテナよりかさばらず軽量だが、適切な木と高さが必要。
        吊るし保管を禁止し、コンテナ使用を義務づけている公園もあります。
      </p>
      <ul>
        <li>
          <strong>必要な高さ</strong>:
          できるだけ高く、幹や周りの枝から離す。米国の国立公園の基準は「地上約 3〜3.7m 以上・幹や枝から約 1.2〜1.8m 以上」など公園により異なる。
        </li>
        <li>
          <strong>適した木</strong>:
          丈夫な幹で、高い位置に、袋の重さには耐えるがクマの体重は支えられない細い枝があるもの。
          太い枝はクマが登る。
        </li>
        <li>
          <strong>ロープ</strong>:
          枝の高さの 2 倍以上の長さの細引き。投擲用の小石入りスタッフサックも用意。
        </li>
        <li>
          <strong>食料袋</strong>:
          ドライバッグに入れ、匂いシール袋 (OPSAK 等) を併用すると安心。
        </li>
      </ul>

      <h2 id="pct-howto">PCT方式の吊るし手順</h2>
      <ArticleHowTo
        name="PCT方式 (Pacific Crest Trail方式) のフードハング"
        description="ロープ 1 本とカラビナ、小枝で吊るす方式。枝越しにロープを通して食料袋を引き上げ、ロープに結んだ小枝をカラビナに引っかけて止めることで、クマが届かない位置に固定します。"
        tool={[
          "枝の高さの 2 倍以上の長さのロープ (細引き)",
          "カラビナ 1 つ",
          "投擲用の小石を入れたスタッフサック",
          "食料用ドライバッグ",
        ]}
        supply={["匂いシール袋 (OPSAK 等)", "ロープに結ぶ小枝"]}
        steps={[
          {
            name: "適切な枝を選ぶ",
            text: "高い位置にあり、幹から十分離れた細い枝を選ぶ。袋の重さには耐えるが、クマの体重は支えられない太さが重要。",
          },
          {
            name: "ロープを枝越しに通す",
            text: "石入りスタッフサックをロープの片端に結び、枝越しに投げる。何度かやり直しても焦らない。",
          },
          {
            name: "カラビナに食料袋を掛ける",
            text: "枝越しに通したロープの片端にカラビナを結んで食料袋を掛け、ロープのもう一方の端をカラビナに通す。",
          },
          {
            name: "袋を引き上げる",
            text: "カラビナに通したロープの端を引き、袋を枝の近くまで引き上げる。",
          },
          {
            name: "ロープに小枝を結ぶ",
            text: "垂れたロープの、手が届くできるだけ高い位置に小枝を巻き結び (クローブヒッチ) で結ぶ。ロープをゆっくり緩めると小枝がカラビナに引っかかって止まり、袋は枝から少し下がった位置で吊られる。袋が十分な高さ (米国の基準で地上約 3m 以上) にあり、幹や周りの枝から離れているか確かめる。",
          },
          {
            name: "翌朝降ろすときは小枝を外す",
            text: "垂れたロープを引いて小枝を手元まで下ろし、小枝を外してからロープをゆっくり緩めて袋を降ろす。木の真下に立たない (落下注意)。",
          },
        ]}
      />

      <h2 id="smell-list">匂い管理対象リスト</h2>
      <p>食料以外もコンテナ / ハングへ:</p>
      <ul>
        <li><strong>調理器具・洗い水・残飯</strong>: 調理直後にすべて密閉</li>
        <li><strong>歯磨き粉・歯ブラシ・うがい水</strong>: 香りのある洗面用品も誘引源になる</li>
        <li><strong>日焼け止め・リップ・ハンドクリーム・虫除け</strong>: 香りのあるものはクマを引き寄せるおそれがある</li>
        <li><strong>ペット用品 (ドッグフード)</strong>: 強い誘引源</li>
        <li><strong>ザック・ウェア</strong>: 食料を入れた服は別保管</li>
      </ul>

      <h2 id="fail-cases">よくある失敗</h2>
      <ul>
        <li>
          <strong>テント内に食料を置く</strong>:
          雨 / 寒さでつい持ち込み、夜間侵入を誘発。
        </li>
        <li>
          <strong>調理場所と就寝場所を離さない</strong>:
          ほぼ同じ場所だと匂いが寝具に染み付く。60m 以上、できれば 100m 離すのが原則。
        </li>
        <li>
          <strong>枝が太すぎる</strong>:
          クマは木登りが得意で、太い枝ならつたって袋に届いてしまう。
        </li>
        <li>
          <strong>ハングの高さ不足</strong>:
          低すぎると立ち上がったクマや木に登ったクマが届く。米国の基準でも地上約 3m 以上が最低ライン。
        </li>
      </ul>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "日本のキャンプ場でもベアキャニスターは必要?",
            a: (
              <>
                必須ではないものの、クマの生息域でテント泊するなら使う価値があります。
                キャンプ場が指定する保管庫がある場合はそれを利用し、無い場合はキャンプ場の案内に従ってください。
                車内に置く場合は外から見えないようにして窓を閉めます (米国では車内保管を日中に限る公園もあります)。詳しい背景は
                <Link href="/articles/camping">キャンプ場でのクマ対策</Link>。
              </>
            ),
            aText:
              "必須ではないものの、クマの生息域でテント泊するなら使う価値があります。指定の保管庫があれば利用し、無ければキャンプ場の案内に従ってください。車内に置く場合は外から見えないようにして窓を閉めます。",
          },
          {
            q: "1 泊だけでもフードハングは要る?",
            a: (
              <>
                クマ生息域なら 1 泊でも対応すべきです。クマは嗅覚が非常に優れており、1 晩でも匂いで寄ってくるおそれがあります。
                夜間にテントを荒らされると 2 日目以降の行動計画が崩壊するリスクもあります。
              </>
            ),
            aText:
              "クマ生息域なら 1 泊でも対応すべきです。クマは嗅覚が非常に優れており 1 晩でも匂いで寄ってくるおそれがあり、テントを荒らされると行動計画が崩壊するリスクもあります。",
          },
          {
            q: "適切な木が無い場所ではどうする?",
            a: (
              <>
                森林限界より上などでは適木が見つからないことがあります。
                その場合はフードコンテナを<strong>テントから離した平らな場所</strong>に置きます。
                崖際や水辺は避けてください。匂い対策の二重袋も併用すると安心です。
              </>
            ),
            aText:
              "森林限界より上などで適木が無い場合はフードコンテナをテントから離した平らな場所に置き、崖際や水辺は避けてください。匂い対策の二重袋も併用すると安心です。",
          },
        ]}
      />

      <ArticleSummary
        points={[
          "クマを引き寄せる大きな要因は食料や残飯などの匂い。",
          "解決策はベアキャニスター or フードハング。テント内に食料を置かない。",
          "フードハングはできるだけ高く (米国の基準で地上約 3m 以上)、幹や周りの枝から離した位置に吊るす。",
          "歯磨き粉・日焼け止め・リップ・残飯も同じ扱い。匂いは食料と同等の誘引源。",
          "調理場所と就寝場所を 60m 以上、できれば 100m 離す。匂いが寝具に染み付かない設計を。",
        ]}
        footer="フードハングは熟練が要ります。最初は明るいうちに練習しておきましょう。"
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：裏付けの取れない割合の数字を削り、PCT方式の吊るし手順・吊るす高さ・容器の容量と置き方・調理場所と就寝場所の距離・車内保管の注意を、環境省のマニュアルや米国の国立公園などの公的情報に合わせて直しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：クマの嗅覚を犬と比べた「数倍」という表現を、推定値であることが分かる書き方に改め、重複していた匂いの管理対象をまとめました。</p>
    </ArticleShell>
  );
}
