import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("hunter-license-guide")!;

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
        <strong>結論</strong>: 狩猟免許は <strong>4 種類</strong>あります。
        ①第一種銃猟（散弾銃・ライフル銃などの装薬銃と空気銃）、②第二種銃猟（空気銃）、③わな猟、④網猟。
        クマの捕獲・駆除に関わるには、多くの場合 <strong>第一種銃猟免許 + 銃所持許可</strong>
        に加え、猟友会などを通じた経験の積み上げという長い道のりが必要です。本記事は取得手順・費用・期間を実務目線で整理します。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            狩猟免許は<strong>4種類</strong>（第一種／第二種銃猟・わな猟・網猟）。
          </>,
          <>
            クマの捕獲・駆除には多くの場合<strong>第一種銃猟免許＋銃所持許可</strong>が必要（猟友会加入は任意）。
          </>,
          <>
            取得は<strong>費用と時間がかかる長い道のり</strong>。自治体の支援制度も要確認。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why", title: "なぜハンターになるのか — 4 つの動機" },
          { id: "types", title: "狩猟免許の 4 種類" },
          { id: "process", title: "免許取得の全体フロー" },
          { id: "cost", title: "費用と期間" },
          { id: "gun", title: "銃所持許可の取得（第一種・第二種）" },
          { id: "after", title: "免許取得後 — 登録・狩猟・実践" },
          { id: "support", title: "自治体の支援制度" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why">なぜハンターになるのか — 4 つの動機</h2>
      <p>
        2021 年度時点で全国の狩猟免許所持者は約 <strong>21 万人</strong>（環境省）。
        1975 年度の約 52 万人と比べると半分以下まで減少しました。一方で、
        20〜40 代の免許所持者は 2010 年代以降増えており、新しい動機で免許を取る人が出てきています。
      </p>
      <ul>
        <li>
          <strong>地域貢献</strong> — 自治体・猟友会の駆除実働部隊として活動
        </li>
        <li>
          <strong>農業従事者の自衛</strong> — 自分の畑をクマ・イノシシ・シカから守る
        </li>
        <li>
          <strong>ジビエ・自家消費</strong> — 自分で獲った肉を食べる文化的価値
        </li>
        <li>
          <strong>環境・野生動物管理</strong> — 個体数管理を通じた生態系保全
        </li>
      </ul>
      <p>
        クマ対策に関わりたい場合、<strong>銃猟免許 + 銃所持許可</strong>が現実的なルートです。
        わな猟は自治体・農家にニーズが大きく、取得しやすい入り口でもあります。
      </p>

      <h2 id="types">狩猟免許の 4 種類</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">免許種別</th>
              <th className="px-3 py-2 text-left">使える猟具</th>
              <th className="px-3 py-2 text-left">主な対象</th>
              <th className="px-3 py-2 text-left">取得難易度</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            <tr>
              <td className="px-3 py-2 font-semibold">第一種銃猟</td>
              <td className="px-3 py-2">装薬銃（散弾銃・ライフル銃）と空気銃</td>
              <td className="px-3 py-2">クマ・シカ・イノシシ・鳥類</td>
              <td className="px-3 py-2 text-red-700">高（銃所持許可が別途必要）</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">第二種銃猟</td>
              <td className="px-3 py-2">空気銃</td>
              <td className="px-3 py-2">主に鳥類・小型動物</td>
              <td className="px-3 py-2 text-amber-700">中（銃所持許可が別途必要）</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">わな猟</td>
              <td className="px-3 py-2">くくりわな・はこわな等</td>
              <td className="px-3 py-2">シカ・イノシシなど（クマをわなで狩猟することは禁止。許可捕獲に限り箱わなで捕獲）</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">網猟</td>
              <td className="px-3 py-2">むそう網・はり網・つき網・なげ網（かすみ網は使用禁止）</td>
              <td className="px-3 py-2">主に鳥類</td>
              <td className="px-3 py-2 text-green-700">低</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="process">免許取得の全体フロー</h2>
      <ol>
        <li>
          <strong>受験申し込み</strong> — 都道府県の鳥獣保護担当課に申請（試験は年に数回。回数は都道府県による）
        </li>
        <li>
          <strong>事前講習会</strong> — 主に都道府県の猟友会が主催。多くは 1 日程度（任意だが強く推奨）
        </li>
        <li>
          <strong>適性試験</strong> — 視力・聴力・運動能力の確認
        </li>
        <li>
          <strong>知識試験</strong> — 鳥獣保護管理法・狩猟規制・鳥獣の見分け方など 30 問（三肢択一）
        </li>
        <li>
          <strong>技能試験</strong> — 銃の取扱い、わなの設置、鳥獣判別など実技
        </li>
        <li>
          <strong>合格・免許交付</strong> — 免許は 3 年ごとに更新
        </li>
      </ol>
      <p>
        受験は <strong>網猟・わな猟が 18 歳以上、第一種・第二種銃猟が 20 歳以上</strong>。
        受験は住所地の都道府県で行います。
      </p>

      <h2 id="cost">費用と期間</h2>
      <h3>狩猟免許のみの場合（わな猟・網猟）</h3>
      <ul>
        <li>受験申請手数料: 5,200 円（免許 1 種類につき）</li>
        <li>事前講習会: 約 5,000 円〜（任意・都道府県や主催団体による）</li>
        <li>診断書代: 約 5,000 円程度（医療機関による）</li>
        <li><strong>合計: 約 15,000 円が目安</strong>（環境省の目安）</li>
        <li>実際に狩猟を始めるには、別に狩猟者登録の手数料・狩猟税や保険料もかかります（わな猟・網猟で手続き全体は 4 万円程度が環境省の目安）</li>
        <li>所要期間: 試験日程は都道府県ごとに決まっているため、申し込み時期によって変わります</li>
      </ul>
      <h3>第一種銃猟（クマ駆除に関わりたい場合）</h3>
      <p>狩猟免許 + 銃所持許可の両方が必要です。以下の金額・期間はあくまで目安で、地域や購入する銃によって大きく変わります。</p>
      <ul>
        <li>狩猟免許関連: 約 15,000 円（上記）</li>
        <li>銃所持許可の申請手数料（講習・教習資格認定・所持許可申請など）: 約 3 万円</li>
        <li>射撃教習の受講料: 約 3 万円程度（射撃場による）</li>
        <li>銃本体（散弾銃）: 中古で約 3 万円〜、新銃で約 30 万円</li>
        <li>ガンロッカー 約 3 万円・装弾ロッカー 約 1 万円</li>
        <li><strong>合計: 環境省の目安では、各種手続きに約 11 万円、銃の準備などを含めた初期投資は 30 万円程度</strong></li>
        <li>所要期間: 講習・教習・所持許可と段階ごとに審査があるため、<strong>数ヶ月単位</strong>でかかります</li>
      </ul>

      <h2 id="gun">銃所持許可の取得（第一種・第二種）</h2>
      <p>
        銃猟免許とは別に、警察に <strong>銃砲所持許可</strong>を申請する必要があります。
        これは銃刀法に基づく厳格な制度で、面接や身辺調査などの審査を経て交付されます。
      </p>
      <h3>銃所持許可の手順</h3>
      <ol>
        <li>猟銃等講習会（初心者講習）受講 → 講習修了証明書（考査あり）</li>
        <li>教習資格認定申請（管轄警察署）。この段階で身辺調査が行われる</li>
        <li>射撃教習（実弾射撃）→ 教習修了証明書</li>
        <li>購入する銃を決め、譲渡等承諾書を得て所持許可申請（再び審査あり）</li>
        <li>所持許可交付 → 銃の受け取り・警察での確認</li>
      </ol>
      <p>
        なお、ライフル銃は原則として散弾銃を 10 年以上継続して所持した人でないと許可されません
        （獣類の被害防止など、例外が認められる場合があります）。
        2024 年の銃刀法改正で、いわゆるハーフライフル銃にも同じような制限がかかるようになりました。
        市町村の推薦を受けた被害防止の捕獲従事者などには特例があるので、詳しくは警察署で確認してください。
      </p>
      <h3>所持許可の主な欠格事由・審査で見られる点（例）</h3>
      <ul>
        <li>一定の精神疾患・アルコール依存・薬物依存</li>
        <li>一定の犯罪歴（罪の種類に応じて一定期間）</li>
        <li>DV・ストーカー行為に関する命令・警告など</li>
        <li>暴力団関係者</li>
        <li>同居する親族の状況なども審査で考慮される</li>
      </ul>

      <h2 id="after">免許取得後 — 登録・狩猟・実践</h2>
      <p>
        免許を取得しただけでは狩猟はできません。次のステップが必要です。
      </p>
      <ol>
        <li>
          <strong>狩猟者登録</strong> — 狩猟する都道府県ごとに毎シーズン登録（狩猟期は原則 11 月 15 日〜翌年 2 月 15 日、北海道は 10 月 1 日〜翌年 1 月 31 日）。
          狩猟税・登録料が必要
        </li>
        <li>
          <strong>狩猟者保険加入</strong> — 狩猟者登録には損害賠償能力（3,000 万円以上の保険・共済への加入など）の証明が必要
        </li>
        <li>
          <strong>猟友会加入</strong> — 任意だが強く推奨。情報共有・グループ猟・駆除事業の窓口
        </li>
        <li>
          <strong>実践経験を積む</strong> — 単独で山に入るのは危険。経験者と同行が原則
        </li>
        <li>
          <strong>有害鳥獣捕獲事業への参加</strong> — 自治体・猟友会経由で駆除事業に参加
        </li>
      </ol>
      <p>
        クマ駆除事業は、通常の狩猟期外でも実施される<strong>許可捕獲</strong>です。
        参加の方法は自治体によって異なり、猟友会を通じて参加する場合もあります。
      </p>
      <p>
        2025 年 9 月からは、市街地など人の生活圏にクマが出たとき、市町村長の判断で銃猟ができる
        <strong>「緊急銃猟」</strong>の制度も始まりました。実際に撃つのは市町村が委託したハンターなどで、
        住宅地での発砲には高い技術と経験が求められます（制度の詳細は
        <Link href="/articles/bear-laws">クマと法律</Link>）。
      </p>

      <h2 id="support">自治体の支援制度</h2>
      <p>
        ハンター不足を解消するため、免許取得を支援している自治体があります。
        内容や条件は自治体ごとに異なります。
      </p>
      <ul>
        <li>
          <strong>受験料・講習料の補助</strong> — 補助の有無・割合は自治体による
        </li>
        <li>
          <strong>銃所持許可関連費の補助</strong> — 実施している自治体もある
        </li>
        <li>
          <strong>女性ハンター向けの講座・育成の取り組み</strong> — 実施している自治体・団体がある
        </li>
        <li>
          <strong>新規ハンター向けの実践講座</strong> — 国や自治体が実地研修つきの講座を開いている例がある
        </li>
      </ul>
      <p>
        詳細は居住する都道府県の <strong>鳥獣保護担当課</strong>に問い合わせてください。
        2024 年 4 月に四国の個体群を除くクマ類が「指定管理鳥獣」に指定され、国による都道府県への財政支援も強化されています（{" "}
        <Link href="/articles/designated-management-2026">
          クマが「指定管理鳥獣」に
        </Link>
        を参照）。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "免許を取れば、すぐにクマを駆除できますか?",
            a: "いいえ。狩猟免許 + 銃所持許可 + 狩猟者登録 + 経験積み上げ + 駆除事業への参加 という流れが必要で、クマ駆除に関われるまでには時間がかかります。わな猟は銃所持許可が要らないため、比較的早く始めやすい入り口です（ただしクマをわなで捕獲できるのは許可捕獲の箱わなに限られます）。",
            aText:
              "いいえ。狩猟免許に加えて銃所持許可・狩猟者登録・経験の積み上げ・駆除事業への参加が必要で、時間がかかります。わな猟は銃所持許可が要らないため始めやすい入り口です。",
          },
          {
            q: "費用が高すぎて諦めそうです",
            a: "わな猟免許の取得だけなら約 1.5 万円、狩猟者登録なども含めて始めるまで 4 万円程度が環境省の目安です。第一種銃猟は初期投資 30 万円程度が目安ですが、受験料・講習料などを補助している自治体もあり、活用できれば実質負担は減らせます。まずは居住する都道府県の鳥獣担当課に相談を。",
            aText:
              "わな猟免許の取得は約 1.5 万円、始めるまで 4 万円程度。第一種銃猟は 30 万円程度が目安。補助のある自治体も。県の鳥獣担当課に相談。",
          },
          {
            q: "女性でも取れますか?",
            a: "もちろん可能です。受験資格に性別の条件はなく、女性を対象にした狩猟体験ツアーなどを開く自治体もあります。",
            aText:
              "可能。受験資格に性別の条件はなく、女性向けの体験ツアーなどを行う自治体もある。",
          },
          {
            q: "都市部に住んでいても取れますか?",
            a: "取れます。試験は住所地の都道府県で受験し、東京都でも実施されています。ただし狩猟者登録は狩猟する都道府県ごとに行い、実際の狩猟・駆除事業は山間部・農村部が中心。近隣県で狩猟者登録をして通う人もいます。",
            aText:
              "可能。試験は住所地の都道府県で受験し、東京でも実施。実猟・駆除は山間部中心で、近隣県に登録して通う人もいる。",
          },
          {
            q: "猟友会に入らなくてもいいですか?",
            a: "法的義務はありませんが、強く推奨です。猟友会経由で情報共有・グループ猟・駆除事業参加・経験者からの指導・狩猟者保険の団体加入などのメリットが大きく、特に新人は孤立すると安全面でも不利です。",
            aText:
              "法的義務なしだが強く推奨。情報共有・グループ猟・駆除参加・指導・保険団体加入のメリット大。新人孤立は危険。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：網猟で使える網（かすみ網は使用禁止）とクマのわな捕獲の扱いを正し、費用の目安を環境省の資料に合わせて改めました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：2025 年に始まった緊急銃猟の制度と、銃刀法改正によるハーフライフル銃の扱いを追記しました。</p>
    </ArticleShell>
  );
}
