import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "nut-crop-map";
const TITLE =
  "ブナ・ナラ結実マップ 2025–2026 — 各都道府県の調査機関と凶作年の検証";
const DESCRIPTION =
  "ブナ・ミズナラ・コナラの結実状況はクマの秋の出没を左右する要因の一つ。各道府県・森林管理局による豊凶調査の公式ソースを集約し、東北5県のブナの結実と環境省の出没件数の対応を年度ごとに整理。獣医工学ラボ運営。";

export const revalidate = 86400; // 1日

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-05-19",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: "2026-05-19",
  dateModified: "2026-12-03",
  author: {
    "@type": "Organization",
    name: "獣医工学ラボ",
    url: "https://www.research-coordinate.co.jp/animal",
  },
  publisher: {
    "@type": "Organization",
    name: "獣医工学ラボ",
    url: "https://www.research-coordinate.co.jp/animal",
  },
  mainEntityOfPage: `${SITE_URL}/research/${SLUG}`,
};

type PrefSource = {
  pref: string;
  agency: string;
  url?: string;
  note?: string;
};

// 堅果類（ブナ・ミズナラ・コナラなど）の豊凶調査の掲載先。
// 環境省「令和8年度都道府県による堅果類等の豊凶調査（結実調査）（速報）」
// （2026-12-02）に載っている掲載先をもとにし、2026-12-03 に各ページが開けることを確認した。
// 年度ごとにページが変わる府県があるため、リンク切れに注意。
const SOURCES: PrefSource[] = [
  {
    pref: "全国（まとめ）",
    agency: "環境省「都道府県による堅果類等の豊凶調査（結実調査）（速報）」",
    url: "https://www.env.go.jp/nature/choju/effort/effort12/r08kenkarui.pdf",
    note: "2026 年度は、クマが生息する 37 都道府県のうち 25 道府県が調査を実施（12 月 2 日時点）。各府県の結果の一覧と掲載先がまとまっている",
  },
  {
    pref: "北海道",
    agency: "北海道 ヒグマ対策室",
    url: "https://www.pref.hokkaido.lg.jp/ks/skn/higuma/216423.html",
    note: "ブナ・ミズナラに加え、ヤマブドウ・コクワの実なりも調査",
  },
  {
    pref: "青森・岩手・宮城・秋田・山形",
    agency: "林野庁 東北森林管理局「ブナ開花・結実調査」",
    url: "https://www.rinya.maff.go.jp/tohoku/sidou/buna.html",
    note: "国有林のブナが対象。開花調査の結果は 7 月上旬に公表され、1989 年からの豊凶指数が載っている",
  },
  {
    pref: "秋田県",
    agency: "秋田県「ブナ豊凶予報及びこれまでのブナ・ミズナラ結実状況」",
    url: "https://www.pref.akita.lg.jp/pages/archive/77382",
    note: "シードトラップによるブナの調査に加え、冬芽の調査から翌年の豊凶を予報",
  },
  {
    pref: "山形県",
    agency: "山形県「山形県ブナ・ナラ豊凶調査」",
    url: "https://www.pref.yamagata.jp/053001/kurashi/kankyo/management/kenkyuucenter/bunahoukyou.html",
  },
  {
    pref: "福島県",
    agency: "福島県「堅果類（ブナ、ミズナラ、コナラ）の豊凶調査結果について」",
    url: "https://www.pref.fukushima.lg.jp/sec/16035b/kennkaruityousakekka.html",
  },
  {
    pref: "栃木県",
    agency: "栃木県「堅果類（ドングリ）の豊凶調査結果とクマの出没にかかる注意喚起」",
    url: "https://www.pref.tochigi.lg.jp/d04/choujyuu/r7_kuma_houkyoutyousa.html",
  },
  {
    pref: "群馬県",
    agency: "群馬県 鳥獣被害対策支援センター「堅果類豊凶調査の結果とクマの秋期出没予測等」",
    url: "https://www.pref.gunma.jp/site/houdou/776859.html",
  },
  {
    pref: "埼玉県",
    agency: "埼玉県「堅果類豊凶調査の結果」",
    url: "https://www.pref.saitama.lg.jp/a0508/news/page/news2026101602.html",
  },
  {
    pref: "新潟県",
    agency: "新潟県「堅果類の豊凶状況調査結果」",
    url: "https://www.pref.niigata.lg.jp/sec/kankyotaisaku/1319666477310.html",
  },
  {
    pref: "富山県",
    agency: "富山県「堅果類（ドングリ）の豊凶調査結果」",
    url: "https://www.pref.toyama.jp/1709/kurashi/kankyoushizen/shizen/yaseiseibutsu/houkyou.html",
  },
  {
    pref: "石川県",
    agency: "石川県「ツキノワグマのエサ資源調査（豊凶予測）」",
    url: "https://www.pref.ishikawa.lg.jp/sizen/kuma/r7kumaesa.html",
  },
  {
    pref: "福井県",
    agency: "福井県「ツキノワグマによる人身被害防止のために」",
    url: "https://www.pref.fukui.lg.jp/doc/shizen/tixyouzixyuu/tukinowaguma2.html",
    note: "豊凶調査の結果と、今秋の出没予測を掲載",
  },
  {
    pref: "長野県",
    agency: "長野県「堅果類豊凶調査結果」",
    url: "https://www.pref.nagano.lg.jp/shinrin/happyou/20260917press.html",
  },
  {
    pref: "岐阜県",
    agency: "岐阜県 自然環境課「堅果類の豊凶予測調査結果」",
    url: "https://www.pref.gifu.lg.jp/site/pressrelease/518581.html",
  },
  {
    pref: "静岡県",
    agency: "静岡県「静岡県のツキノワグマ」",
    url: "https://www.pref.shizuoka.jp/kurashikankyo/shizenkankyo/wild/1017680.html",
  },
  {
    pref: "愛知県",
    agency: "愛知県「ツキノワグマについて」",
    url: "https://www.pref.aichi.jp/soshiki/shizen/tsukinowaguma.html",
  },
  {
    pref: "滋賀県",
    agency: "滋賀県「堅果類豊凶調査結果とツキノワグマの出没予測」",
    url: "https://www.pref.shiga.lg.jp/dg00/press-release/33776.html",
  },
  {
    pref: "京都府",
    agency: "京都府「ツキノワグマについて（出没情報）」",
    url: "https://www.pref.kyoto.jp/choujyu/kumanitsuite.html",
  },
  {
    pref: "兵庫県",
    agency: "兵庫県「ドングリ類の豊凶調査結果とツキノワグマ出没注意喚起」",
    url: "https://web.pref.hyogo.lg.jp/nk20/r7hokyochosa.html",
    note: "調査は県の森林動物研究センターが実施",
  },
  {
    pref: "奈良県",
    agency: "奈良県「ツキノワグマの餌資源である堅果類の豊凶状況」",
    url: "https://www.pref.nara.lg.jp/n118/p043035.html",
  },
  {
    pref: "鳥取県",
    agency: "鳥取県「ドングリ類の豊凶調査報告とツキノワグマ出没注意喚起」",
    url: "https://db.pref.tottori.jp/pressrelease.nsf/webview/29793CB4D09F8EDF49258E670022443C",
  },
  {
    pref: "島根・広島・山口",
    agency: "島根県 中山間地域研究センター「クマの出没・被害状況と出没予測」",
    url: "https://www.pref.shimane.lg.jp/admin/region/kikan/chusankan/choju/kuma_.html",
    note: "西中国山地の調査として島根県が取りまとめて公表",
  },
  {
    pref: "広島県",
    agency: "広島県「ツキノワグマ」（野生鳥獣の保護管理ポータルサイト）",
    url: "https://www.pref.hiroshima.lg.jp/site/wildlife-management/wm-bear-main.html",
  },
];

// 東北5県のブナの結実と、環境省が公表している全国の出没件数（年度）の対応。
// 結実: 東北森林管理局「ブナ開花・結実調査」の結実判定（src/data/buna-index.ts の fruitClass）
// 件数: 環境省「クマ類の出没情報について［速報値］」（令和8年11月10日）および
//       「令和4年度クマ類出没状況等について（途中経過）」表1（2009〜2021年度、ツキノワグマのみ）
type HistoricalRow = {
  year: number;
  status: string;
  events: string;
  note: string;
};

const HISTORICAL: HistoricalRow[] = [
  {
    year: 2019,
    status: "東北5県すべてで大凶作",
    events: "全国 18,317 件",
    note: "前年度（12,809 件）の約 1.4 倍",
  },
  {
    year: 2020,
    status: "宮城・山形で大凶作、岩手で凶作、青森・秋田は並作",
    events: "全国 20,867 件",
    note: "前年度比 +14%。比較できる 2009 年度以降で当時の最多",
  },
  {
    year: 2021,
    status: "岩手・秋田で大凶作、青森・宮城・山形で凶作",
    events: "全国 12,731 件",
    note: "前年度比 -39%。結実が悪くても件数が少ない年もある",
  },
  {
    year: 2022,
    status: "青森・岩手・秋田・山形で並作、宮城で凶作",
    events: "全国 11,136 件",
    note: "前年度比 -13%",
  },
  {
    year: 2023,
    status: "東北5県すべてで大凶作",
    events: "全国 24,348 件",
    note: "前年度の約 2.2 倍。人身被害は 198 件・219 人（うち死亡 6 人）で当時の最多",
  },
  {
    year: 2024,
    status: "青森・宮城で豊作、岩手・秋田・山形で並作",
    events: "全国 20,513 件",
    note: "前年度比 -16%",
  },
  {
    year: 2025,
    status: "東北5県すべてで大凶作",
    events: "全国 50,801 件（速報値）",
    note: "前年度の約 2.5 倍。比較できる 2009 年度以降で最多",
  },
];

export default function NutCropMapPage() {
  return (
    <PageShell title={TITLE} lead={DESCRIPTION}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <nav
        aria-label="パンくずリスト"
        className="not-prose mb-4 flex flex-wrap items-center gap-1 text-sm text-stone-500"
      >
        <Link href="/" className="hover:text-stone-900">
          ホーム
        </Link>
        <span>›</span>
        <Link href="/research" className="hover:text-stone-900">
          研究・知見
        </Link>
        <span>›</span>
        <span className="font-semibold text-stone-700">ブナ・ナラ結実マップ</span>
      </nav>

      <p className="lead">
        <strong>要旨</strong>: ブナ・ミズナラ・コナラの結実状況は、その年の秋のクマ出没件数を左右する要因の一つです。
        本ページでは、各道府県・森林管理局が公表する豊凶調査の<strong>一次ソース</strong>を集約し、
        東北5県のブナの結実と環境省の出没件数の対応を年度ごとに整理します。
      </p>

      <h2 id="why">なぜブナ・ナラの結実が重要か</h2>
      <p>
        ツキノワグマは冬眠前（9〜11 月）に大量のカロリーを蓄える必要があります。
        この時期の主食が <strong>ブナ・ミズナラ・コナラ・クリ</strong> といった堅果類です。
        ブナは <strong>マスティング</strong>（複数年に一度の同調的大豊作）という特殊な結実周期を持ち、
        凶作年には広域でほぼ同時に実をつけません。
      </p>
      <p>
        凶作年のクマは山中で食物を得られず、人里に降りて<strong>柿・栗・畑作物・生ゴミ</strong>を求めます。
        これが、凶作の年に秋の人身被害・農作物被害が増える主な理由と考えられています。
        ただし、堅果類以外の食物が代わりになって出没が抑えられる場合もあります（環境省）。
        詳しい解説は{" "}
        <Link href="/articles/beech-mast-bear">
          ブナの豊凶とクマの出没 — 隔年結実とマスティングの生物学
        </Link>
        を参照してください。
      </p>

      <h2 id="historical">過去の結実状況とクマ出没件数の対応</h2>
      <p>
        東北森林管理局のブナ開花・結実調査による東北5県（青森・岩手・宮城・秋田・山形）の結実の判定と、
        環境省が公表している全国の出没件数を年度ごとに並べました。
      </p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">年</th>
              <th className="px-3 py-2 text-left">結実状況</th>
              <th className="px-3 py-2 text-left">クマ出没件数</th>
              <th className="px-3 py-2 text-left">備考</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {HISTORICAL.map((r) => (
              <tr
                key={r.year}
                className={
                  r.status.includes("凶作")
                    ? "bg-red-50/60"
                    : r.status.includes("豊作")
                      ? "bg-green-50/60"
                      : ""
                }
              >
                <td className="px-3 py-2 font-bold tabular-nums">{r.year}</td>
                <td className="px-3 py-2">{r.status}</td>
                <td className="px-3 py-2 tabular-nums">{r.events}</td>
                <td className="px-3 py-2 text-stone-600">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-stone-600">
        ※ 東北5県すべてでブナが大凶作となった 2019・2023・2025 年度は、いずれも前年度より出没件数が大きく増えました。
        一方で、2021 年度のように結実が悪くても件数が少ない年もあり、出没件数は豊凶だけで決まるわけではありません。
        出没件数は環境省「クマ類の出没情報」の年度集計（4 月〜翌 3 月、北海道を除く）で、2021 年度以前はツキノワグマのみの集計です。
        都道府県ごとに集計方法が異なり、2025 年度は速報値（2026 年 11 月 10 日時点）です。
      </p>

      <h2 id="sources">各都道府県の調査機関一覧</h2>
      <p>
        最新の結実情報は、以下の各機関の公式ページ・調査結果 PDF をご確認ください。
        多くの府県は<strong>秋（9〜10 月ごろ）</strong>に当年の調査結果を公表しています（東北森林管理局の開花調査は 7 月上旬）。
      </p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">都道府県</th>
              <th className="px-3 py-2 text-left">掲載ページ</th>
              <th className="px-3 py-2 text-left">備考</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {SOURCES.map((s) => (
              <tr key={s.pref}>
                <td className="px-3 py-2 font-semibold whitespace-nowrap">
                  {s.pref}
                </td>
                <td className="px-3 py-2">
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-700 underline hover:text-amber-900"
                    >
                      {s.agency}
                    </a>
                  ) : (
                    s.agency
                  )}
                </td>
                <td className="px-3 py-2 text-stone-600">{s.note ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-stone-500">
        ※ リンクは環境省の速報（2026 年 12 月 2 日時点）に載っている掲載先です。年度ごとにページが変わる府県があるため、見つからない場合は各府県のサイトで「堅果類 豊凶」などで検索してください。
        青森・岩手・宮城の各県は 2026 年度の県による調査結果の掲載がなく、東北森林管理局の調査が手がかりになります。関東・中部・近畿中国の各森林管理局も国有林のブナなどの調査結果を公表しています。リンク切れや追加要望は{" "}
        <Link href="/credits">運営情報</Link>のお問い合わせ先までお寄せください。
      </p>

      <h2 id="kumawatch-usage">くまウォッチのリスクスコアへの組み込み</h2>
      <p>
        くまウォッチでは、東北5県（東北森林管理局のブナ開花調査）と福島県（県の堅果類豊凶調査）の豊凶情報を{" "}
        <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">
          src/data/nut-crop.ts
        </code>
        に集約し、地域別リスクスコアの<strong>季節係数補正</strong>に組み込んでいます。
        それ以外の都道府県や、当年の調査結果がまだ無い場合は補正をかけません。
      </p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-xs text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left">結実レベル</th>
              <th className="px-3 py-2 text-left">スコア補正係数</th>
              <th className="px-3 py-2 text-left">想定される出没傾向</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            <tr className="bg-red-50/60">
              <td className="px-3 py-2 font-semibold">大凶作〜並凶作</td>
              <td className="px-3 py-2 tabular-nums">×1.40</td>
              <td className="px-3 py-2 text-stone-600">人里への大量降下</td>
            </tr>
            <tr className="bg-orange-50/60">
              <td className="px-3 py-2 font-semibold">並凶作〜やや凶作</td>
              <td className="px-3 py-2 tabular-nums">×1.15</td>
              <td className="px-3 py-2 text-stone-600">通常より多い出没</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">平年並み</td>
              <td className="px-3 py-2 tabular-nums">×1.00</td>
              <td className="px-3 py-2 text-stone-600">基準値</td>
            </tr>
            <tr className="bg-green-50/60">
              <td className="px-3 py-2 font-semibold">並作〜やや豊作</td>
              <td className="px-3 py-2 tabular-nums">×0.95</td>
              <td className="px-3 py-2 text-stone-600">山中で完結しやすい</td>
            </tr>
            <tr className="bg-green-50/60">
              <td className="px-3 py-2 font-semibold">豊作</td>
              <td className="px-3 py-2 tabular-nums">×0.90</td>
              <td className="px-3 py-2 text-stone-600">出没はやや減少</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        係数は運営側が目安として設定した値で、統計的に推定したものではありません。
        区分の境目（開花指数 1.0 未満を凶作側とする等）は、東北5県の開花指数と秋の出没の偏りの関係（2019〜2025 年の 7 年分）を参考にしています。
        実際のリスクは凶作度合いだけでなく、<strong>人口分布・誘引物・前年度の個体数</strong>などにも左右されるため、補正は目安としてご利用ください。
      </p>

      <h2 id="caveats">注意事項</h2>
      <ul>
        <li>
          ブナ・ミズナラ・コナラの<strong>豊凶は同じ年にそろうとは限りません</strong>（例: 2026 年の福井県はブナが豊作、ミズナラが不作以下）。地域によって出没と関係の深い樹種も異なるため、複数の樹種の結果をあわせて見てください。
        </li>
        <li>
          北海道（ヒグマ）では、ブナ・ミズナラに加えて<strong>ヤマブドウ・コクワ</strong>の実なりも調べられています。本州のツキノワグマ向けの調査とは対象が異なる点に注意してください。
        </li>
        <li>
          結実調査は<strong>目視調査やシードトラップ（落下種子の回収）</strong>によるもので、機関によって調査地点数・豊凶の区分の仕方にばらつきがあります。隣接県でも結果が異なる場合があるため、複数機関の調査を併読することを推奨します。
        </li>
        <li>
          豊作の年でも、人里に誘引物があれば出没することがあります（環境省）。人の生活圏の近くで暮らすクマ（<strong>アーバンベア</strong>）の問題も指摘されており、豊凶だけで出没を予測することはできません。詳細は{" "}
          <Link href="/articles/urban-bear">アーバン・ベア（都市型出没）</Link>
          を参照してください。
        </li>
      </ul>

      <h2 id="related">関連ページ</h2>
      <ul>
        <li>
          <Link href="/articles/beech-mast-bear">
            ブナの豊凶とクマの出没 — 隔年結実とマスティングの生物学
          </Link>
        </li>
        <li>
          <Link href="/articles/autumn-forecast-2026">
            2026 年 秋のクマ大量出没予報
          </Link>
        </li>
        <li>
          <Link href="/articles/bear-2025-retrospective">
            2025 年クマ大量出没を振り返る
          </Link>
        </li>
        <li>
          <Link href="/articles/urban-bear">
            アーバン・ベア（都市型出没）
          </Link>
        </li>
        <li>
          <Link href="/place/ranking">全国クマ警戒マップ 直近 90 日</Link>
        </li>
      </ul>

      <p className="text-sm text-stone-500">
        2026 年 12 月 3 日 改訂：過去の結実状況と出没件数の表を東北森林管理局と環境省の公表値に合わせて直し、各府県の豊凶調査へのリンクを環境省の最新の一覧にもとづいて差し替えました。
      </p>
    </PageShell>
  );
}
