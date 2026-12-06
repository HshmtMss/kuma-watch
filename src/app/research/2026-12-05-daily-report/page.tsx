// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月5日 / mode: daily-report / 生成日: 2026-12-06
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-05-daily-report";
const TITLE = "2026年12月5日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月5日に確認されたクマ関連事案は計9件であり、福島県、長野県、京都府で各2件、埼玉県、愛知県、和歌山県で各1件が記録された。和歌山県での線路衝突事案や埼玉県での捕獲、駐車場近傍での出没など、交通機関や施設周辺を含む多様な環境下での接触動向が確認されている。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-06",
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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: {
    "@type": "Organization",
    name: "獣医工学ラボ",
    url: "https://www.research-coordinate.co.jp",
  },
  publisher: {
    "@type": "Organization",
    name: "獣医工学ラボ",
    url: "https://www.research-coordinate.co.jp",
  },
  mainEntityOfPage: `${SITE_URL}/research/${SLUG}`,
};

const REFERENCES: { title: string; url: string; site?: string }[] = [
    {
      "title": "2026年12月5日 和歌山県高野町 高野町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE1PSkhSdktBREdqbkxLbk5QVHRlYVZXY0JyRWExdzlEam0zd0JRam9HcHNCVUhZUXl2QUlNMXpaMm8wanZkel82MGNWODFpN216Sy1DMFZLeTBXOURZcFlmZG56dXZuRFVadFphdUg4Ym5aUktoVVl3WVlWdF9zRjA?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 長野県岡谷市 やまびこ国際スケートセンターの出没情報",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBLMEJrRDB4cXlMaEhOcVFYeVNWS3FyMThiNTdoUHp1bU5rUldDTlpnR2dTbVB6T3dKSHhSRHoxUjdnbURtelJjXy1PTWVtcGxLMXZNOFVSVVNaNDFSVHRsTXFaMVFJeFp1T0k3QkZua0E?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 埼玉県越生町 麦原の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月5日 福島県会津若松市 東山町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxOYm1xdTFuSXpfYldZQXRxQlhtU20xUE9hTEFsVEFHLXZULWlHdlloeE14ckloYTRkbFF3ZHNjc09sTDAwMzVIQmJPWVU4VTdxTVYtVnl0ZjctZzFYU1BpYVVUV1hjTWVNNVJIQXhrZGNqZ3d2ZUJkT3JkU1lqMkI0QzZR0gGHAUFVX3lxTE9fWGxVMFZnR1BucXAyWmc1Z1lEUWIzYzFzRzhpUnJzRVhvb3ktMmdpbUpIakFpQmJUdUgtTDYyeEV2SUQxckl6OEN6dG1ucmFONFZvZUtucEJ2Y3d4VlVmaWp0dFVIZE11emhKSGQtZGtPSzJUUW9tcXRTbG02bjB0RFcyRmpCTQ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 福島県郡山市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9BQU5rN3ZjN0UyaXZSUGZKSE8zUFdSRWhKR0ZXUDJFQU4tdEtqa1Jnb05JMlZxUDI2UTJhTEN3b2pkMEJROHA4U2Z4T2dZQmVsb2Zyd1NnR3NZU1N6UlhCT0I2c3hVSTM1?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 長野県軽井沢町 長倉の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPbWsya0JRUkpZU2MtTTJkQkt1alFHYkpfd2owcFlWTTA3cGFtY2VZLWRMQmJjdG0zZ080Z3JWUFp2MDJLX1J0Z0ZLOXdUQ1p0RHlnTjBXdWFUellHQ1RfZzMxd0hhdjdDdHVPQ0UzYWVRT3BsdDI1S1JCZi01R09LSUlfWm8wT3hIbjFyQVlSbDZza0RmVWxUZDBYR0LSAaIBQVVfeXFMTVFrLUZ4akxUMk5oc2hLWnVCVjY1T1EwX0ZSeHVoT19OcjNMWURnOUIxa29lSmhlNlp1dVB3ajRzNlJTU3lXdzB6ZlBHRS1QdFBGM3U4RmRBdnBWcEk4bzY4Ul96S3lfS0VMbEVnZHQ1Ym1wbjF5aUI5TzdaN3UwMHpzV2l6ajMzMndfWkNLQjFFb1ZqWEV2VlUxTVhqMk1aOGln?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 愛知県豊田市 八草町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPeHk0cDRwZHdta05ZakRfQlVYVjFhVmFuOEp2Mkp1b2FIXzBMOHAybkJRZF9FdWhBYXVrd1hJOW5UVlVKdC11RDlhdTFpSjJLeGo3ZVlKWkZJc3VPUG1NNUxEWmJxdXFWNzNFUkRlcUxqSFo0UHVpVklNdUlfdnlfb2J5enB3eG1jbW5WdFAzTXZWV2JVNi1kdDQwdkvSAaIBQVVfeXFMTnJSdHg4TURZODhmU3M5SjJuRzJCTk1iZU1DQnYxSVhOTU13NTNncHgwc1dmLWFrc3RBNENUcXE0ZDU4MjN5OEFuMEo5VXdqWDhoYnAxOXdDOWcyYU5LUTN4MjBRZkNud29aYmtSOThjbl9TZTBBd0ZXMkZNN1VEVnU1aWxqUF8zdDVPdWhOR3RNMU1lSmo2T0hMU2o5QXQ3bHhR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 京都府南丹市 日吉町保野田岸根の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxONjdLOEhtenpEX25ZR3JhYndHLWRhNzBvTU9fOVhvZkVvcGlObFZvblp1VlFMY3U0OXc5TUJVR25wUTFBaGxTMHE5SGIwdHlkeWxld3ZRcHRZZEdmMXdJSzRTM2E4cVllNTJ4YW9hM1EzOVlMUXJwZ3lzelNqMG8zbmR2Z05oVXVJMl9FbTMwVHROM1VnTjYzb3R0LULSAaIBQVVfeXFMTzJyQkxMTUhNak5rWFVmTmZpY0lYV0xJTUNIdXktbllMSzREeDd3c296UEZxQjUweFJqSFpVVnFuWUhYMXRqZGw4LU9zSTVreHdscl9HZXhEYU5KZDI4dGVBd0dqYVJ2Y25PdndhZEJQS1YxMC1UNU1RcVFKSVFySzV5VVQzVUhyRW1Tc0JrOU42NXgyXzlIVnRFb3BXaDFhVkhR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月5日 京都府舞鶴市 瀬崎の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOR3hXRjFtRnZBZTVHY3pZTm1qTTEyLU90Q1FrUXV5NTFUdEtXX3lrNGdXbzVlNjh0WkFHVHVwaW82bG5KOVk1SmhyVDJuNG9BY3RfRkJNV2lBczRRX3ZYaUZ6OTZxLVRWZFVHb242cDVaWFlYb2psNC1mM041OEdJbjZhaGlRX2VCbWxYRXFfSVhnMk9LYXpEM1Jhdm_SAaIBQVVfeXFMTnZkWWp0b082TUNWZ0ZJcWh2ZnBuY0NISlBuQ3dmX0NjTlZwdFh4WU1QYVJuT2dCdXVFM193SS1mZ3FLRU5RY3FWdnpUd3EwZjBFOXBha0d1Rk5xZ0hoZ2FRVHBxSlFHQ2c4UUpMWUxNeUNBSXg1b216RGhUeFNvSTdGcE5mLTJOTk5qRU9sTWNZd0RFM01HYl96SndlOXBCaUxB?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"福島県","count":2},{"pref":"長野県","count":2},{"pref":"京都府","count":2},{"pref":"埼玉県","count":1},{"pref":"愛知県","count":1},{"pref":"和歌山県","count":1}];

export default function ResearchPage() {
  return (
    <PageShell title={TITLE}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <div className="not-prose mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500">
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">
          日次レポート
        </span>
        <span>対象期間: 2026年12月5日</span>
        <span>·</span>
        <span>公開: 2026-12-06</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={9}
        periodLabel={"2026年12月5日"}
      />

      <h2>出没概要と主要事案の分析</h2>
      <p>2026年12月5日における全国のクマ関連事案の総件数は9件であった。都道府県別の分布をみると、福島県で2件、長野県で2件、京都府で2件が報告され、埼玉県、愛知県、和歌山県において各1件の事案が記録されている。人身被害に関する直接の記録は報告されていないものの、インフラ設備との衝突や捕獲事例、公共的施設の近傍における出没が記録されている。</p>
      <h3>交通インフラおよび施設周辺における事案</h3>
      <p>当日の特筆すべき事案として、交通インフラ上での物理的接触が報告された事例がある。和歌山県高野町では、線路上でクマ1頭と衝突する事案が発生し、その現場においてさらに別の2頭が目撃された（※1）。本件では合計3頭の個体が同一地点またはその近傍に存在していたことが確認されており、線路への侵入と運行車両との衝突という重大な事象が生じている（※1）。</p>
      <p>また、公共施設周辺への接近事例として、長野県岡谷市のやまびこ国際スケートセンター駐車場近くにおいてクマが目撃された事案が記録されている（※2）。施設の付帯設備である駐車場付近という、人の往来が生じうる環境に個体が接近した状況が示されている（※2）。</p>
      <h3>個体捕獲の対応状況</h3>
      <p>自治体等の対応としては、埼玉県越生町麦原地内においてクマ1頭が捕獲された（※3）。目撃情報にとどまらず、個体の物理的確保に至った事例であり、地域内における出没リスクに対する直接的な除去対応が実施されたことが示されている（※3）。</p>
      <h2>地域別の出没傾向と詳細</h2>
      <h3>東北地域</h3>
      <p>東北地域では福島県において2件の事案が確認された。会津若松市東山町においてクマの目撃が記録された（※4）。また、郡山市においてもクマの目撃事案が報告されている（※5）。なお、郡山市の記録については2026年12月5日が報道日であり、実際の発生日は不明であると報じられている（※5）。</p>
      <h3>関東地域</h3>
      <p>関東地域では埼玉県において1件の事案が記録された。越生町麦原地内でクマ1頭が捕獲された事例であり、目撃対応のみならず捕獲による個体管理が行われた地域として記録されている（※3）。</p>
      <h3>中部地域</h3>
      <p>中部地域では長野県で2件、愛知県で1件の計3件が報告された。長野県では岡谷市のやまびこ国際スケートセンター駐車場近くでの目撃事案（※2）に加え、軽井沢町長倉においてクマの出没が記録されている（※6）。愛知県においては、豊田市八草町においてクマ出没の可能性が報告された（※7）。確定的な目撃情報のみならず、出没可能性の段階から警戒対象として記録されている点が特徴的である（※7）。</p>
      <h3>関西地域</h3>
      <p>関西地域では京都府で2件、和歌山県で1件の計3件が記録された。京都府内では、南丹市日吉町保野田岸根においてクマ出没が記録され（※8）、舞鶴市瀬崎においてもクマの出没が確認されている（※9）。和歌山県高野町では、前述の通り線路上でクマ1頭との衝突が発生し、さらに2頭が目撃される複合的な事案となった（※1）。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市町村</th>
              <th className="px-3 py-2">地区・地点</th>
              <th className="px-3 py-2">事案概要</th>
              <th className="px-3 py-2">記録ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">埼玉県</td><td className="px-3 py-2 text-xs">越生町</td><td className="px-3 py-2 text-xs">麦原</td><td className="px-3 py-2 text-xs">クマ1頭を捕獲</td><td className="px-3 py-2 text-xs">（※3）</td></tr>
            <tr><td className="px-3 py-2 text-xs">福島県</td><td className="px-3 py-2 text-xs">会津若松市</td><td className="px-3 py-2 text-xs">東山町</td><td className="px-3 py-2 text-xs">クマ目撃</td><td className="px-3 py-2 text-xs">（※4）</td></tr>
            <tr><td className="px-3 py-2 text-xs">福島県</td><td className="px-3 py-2 text-xs">郡山市</td><td className="px-3 py-2 text-xs">未記載</td><td className="px-3 py-2 text-xs">クマ目撃（報道日基準）</td><td className="px-3 py-2 text-xs">（※5）</td></tr>
            <tr><td className="px-3 py-2 text-xs">長野県</td><td className="px-3 py-2 text-xs">岡谷市</td><td className="px-3 py-2 text-xs">やまびこ国際スケートセンター</td><td className="px-3 py-2 text-xs">駐車場近くで目撃</td><td className="px-3 py-2 text-xs">（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">長野県</td><td className="px-3 py-2 text-xs">軽井沢町</td><td className="px-3 py-2 text-xs">長倉</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※6）</td></tr>
            <tr><td className="px-3 py-2 text-xs">愛知県</td><td className="px-3 py-2 text-xs">豊田市</td><td className="px-3 py-2 text-xs">八草町</td><td className="px-3 py-2 text-xs">出没の可能性</td><td className="px-3 py-2 text-xs">（※7）</td></tr>
            <tr><td className="px-3 py-2 text-xs">京都府</td><td className="px-3 py-2 text-xs">南丹市</td><td className="px-3 py-2 text-xs">日吉町保野田岸根</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※8）</td></tr>
            <tr><td className="px-3 py-2 text-xs">京都府</td><td className="px-3 py-2 text-xs">舞鶴市</td><td className="px-3 py-2 text-xs">瀬崎</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※9）</td></tr>
            <tr><td className="px-3 py-2 text-xs">和歌山県</td><td className="px-3 py-2 text-xs">高野町</td><td className="px-3 py-2 text-xs">高野町</td><td className="px-3 py-2 text-xs">線路で1頭衝突、他2頭目撃</td><td className="px-3 py-2 text-xs">（※1）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <h3>季節要因と活動動向</h3>
      <p>12月上旬という時期において、全国複数箇所で依然として出没および個体確認が継続している。東北から関西に至る広範囲で目撃や捕獲が報告されており、一部の個体が活動状態を維持している実態が記録から裏付けられている。特に和歌山県高野町のように同時に3頭の個体が確認される事例も生じており（※1）、単独行動個体のみならず複数個体での動向がみられる点に留意を要する。</p>
      <h3>餌資源と空間利用</h3>
      <p>記録された地点の多くは、町名や集落単位での出没にとどまらず、線路（※1）や運動施設の駐車場近傍（※2）といった具体的な空間構造物と関連している。餌資源の状況についての直接的な記録記述は存在しないものの、個体が山林等の自然環境から開けた土地や施設近隣へと行動圏を広げている様子が読み取れる。</p>
      <h3>人口圏およびインフラへの接近度評価</h3>
      <p>今回の記録群における最大のリスク要因は、インフラ空間および人間利用施設への直接的な進入である。和歌山県高野町の線路上での衝突事案（※1）は、輸送機関の安全運行および乗客や乗務員に対する潜在的危険を示すものである。また、長野県岡谷市におけるスポーツ施設駐車場付近での目撃（※2）は、不特定多数の利用者が存在する空間への接近を示唆している。さらに愛知県豊田市のように出没の可能性が警戒される事例（※7）や、埼玉県越生町のように捕獲に至る事例（※3）も存在し、人間居住圏との境界領域における厳格な監視体制が求められる状況である。</p>

      {REFERENCES.length > 0 && (
        <>
          <h2>参考文献</h2>
          <ol className="text-sm">
            {REFERENCES.map((r, idx) => (
              <li key={idx}>
                {r.url.startsWith("http") ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.title}
                  </a>
                ) : (
                  // 取り込み元 ID (例: iwate-morioka-mymap) は URL ではないのでリンクにしない
                  // (相対リンク /research/<id> になり 404 を生むため)。
                  r.title
                )}
                {r.site && <span className="text-stone-500"> — {r.site}</span>}
              </li>
            ))}
          </ol>
        </>
      )}

      <ResearchPlaceLinks slug={SLUG} />

      <hr className="my-10 border-stone-200" />

      <div className="not-prose rounded-2xl border border-stone-200 bg-stone-50 p-5 text-sm leading-relaxed text-stone-700">
        <div className="mb-2 font-semibold text-stone-900">監修・編集</div>
        <dl className="grid grid-cols-[6rem_1fr] gap-y-1 text-xs sm:text-sm">
          <dt className="text-stone-500">執筆</dt>
          <dd>AI（大規模言語モデル）による情報集約</dd>
          <dt className="text-stone-500">監修</dt>
          <dd>獣医工学ラボ（リサーチコーディネート株式会社）</dd>
          <dt className="text-stone-500">対象期間</dt>
          <dd>2026年12月5日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-06</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-06</dd>
          <dt className="text-stone-500">データ範囲</dt>
          <dd>くまウォッチ sightings.json (内部集計データのみ)</dd>
        </dl>
        <p className="mt-3 text-xs text-stone-600">
          本記事は、くまウォッチが収集した出没データを LLM が分析・文章化した内容を、獣医工学ラボの獣医師が確認・編集の上で公開しています。事実関係に誤りを発見された場合は{" "}
          <a
            href="mailto:contact@research-coordinate.co.jp?subject=KumaWatch%20研究記事の訂正"
            className="text-blue-700 underline"
          >
            contact@research-coordinate.co.jp
          </a>
          {" "}までご連絡ください。
        </p>
      </div>
    </PageShell>
  );
}
