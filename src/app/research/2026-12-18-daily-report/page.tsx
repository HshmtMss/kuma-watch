// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月18日 / mode: daily-report / 生成日: 2026-12-19
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-18-daily-report";
const TITLE = "2026年12月18日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月18日に記録された国内のクマ出没事案は計8件であり、島根県での複数頭の出没や宮城県の民家敷地内における動物被害の可能性など、生活圏への接近が確認された。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-19",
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
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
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
      "title": "2026年12月18日 宮城県仙台市 民家の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE9Dbm4tTWsweTNWeERvY0NObFZxWkZzd010THlzUGM3bTVQS1E1QjNXU1FORmZUeU9KUkdXZnphMG1zOVM4VjBSTWJoekIybjdOSXAtLTRQcHlScUlUWUUwQVVKMWkzV3E4ZkxlN0o4enFTbEVfUTdBbE1PZkJlT00?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月18日 長野県飯田市 飯田西中学校近くの出没情報",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9UblBrZk03RUdXMVgyRmluRkdGVFJLTW5jVXVHM1V6OXAxcndxMmZBLVlYQTR4cXBBano1TnMzRmQ5djVxcHpwM3laM0VmLVBNbUYxVG1ZR0hkTXhJaW5sM2FwaGtBRjd0eFI5bjVFTmE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月18日 島根県雲南市 雲南市三刀屋町多久和の市民バス福谷バス停付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月18日 群馬県渋川市 北橘町下南室の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNQmd5clFkeFI2UGFaUG9pWHB3RS1xNWk0YUpWMW4tQ3ZKZUZYYTVNeERzaHpacGVtaEpUd2otM0FvbHhkVVhBZi1sZXRzYUpQMnc5Q2hfYmd3T2htOWJOWDRFS3ZZcG5Ib091TEhKTExlWWs5NUU2OFhtTDF6Z0xnVHVoLVR2RVB4cElLc2hfcy1wMkpYQTh4dVhMcTfSAaIBQVVfeXFMTndTZDJqOTd1LXM0VFRBcnI1bmtYU0xrdmJNbHpyVUwySGtMVDdZRlRQaGdyLWpfYV9ZTnVvcVJ2bDRBQlpjVWRNVFNWWEh1dDZYbWlLaFNzYjJVc1M3U29NeVBMY3VfWWcwU0lZU2dCdXNTc3pyRTFIcDhEekFHWUNhMmIyaTlFal9KOEJucmNUYkdxQmZOZWx2Xy04U2dPdWFR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月18日 東京都日の出町 大久野の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQV0VqVVNRQTdLVDJobWZoUldPbm1YZXRvellGVkN1Tllia2tFb1h5aHFTakY0SWh4WHNXb3Q5cHhkc2RhM3A5SkZFUmlMOXlhOGhwYWFHMXhyLU9tVmVDMDhtRmhZbk0tR2JDbDJKWEVuaWxFNlI0YTdpN1lQTHFkWFMyM0E2Q2dZTUFFdUxyME9IdXYwYTZDUm1iTDjSAaIBQVVfeXFMTXN2NW1oVWlqaWhoYUFobVVHOVhWZ3hMeW5OWS1sbkhqMTlzazN0eVE4Wkh3Q1JvZW5NcDMtLXlDMlFDMjRMdTAwVHpVM0dQdzRQN3NGd0JUamRUQ1RGUjZWTVNaUDdtQkp6czZKVnFtYjh1M3lQTFM5cXg4LXJWcWFwaEtkTFRoOGlnVlZyYXVwblVXSnZJWVZZZzZlczFtWU1R?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月18日 新潟県南魚沼市 新潟県南魚沼市君帰の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月18日 島根県雲南市 三刀屋町多久和の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPNFBwZl8tZExEWE9Wcnp0c3ItOW1CZS02WkFlaWVqRzB3YXdWdE5ocGVFOTlXSFlXSktXMWp2NDRQOUNpQ1RiOXV1R0Fhdm9xV0k5VmY3aGdqWlh4T0ZDcU9zbG8taWwtN2FUa3BRWDNQR3M5Q2k4b1BRRDBHazZzV0VKRU0tN1duNDRtUmFLUm40Tkw1Ykk4YW0zSDfSAaIBQVVfeXFMTkt3TXVPdHZ4bzhwZmxtQzFKWVNac1RuM2RBX19jb19kYnVfWFhtWkZZSWlzM3BoSUc3QjJQbmRqRk9pRDdiaVgtZUVRTFRVVzJtSGVtZndBVFN3WUZuMHZ5enZDX3BuTUVVdDhuVEktU0daVEdoeDVpZXpkWXpKZl96S0pkUDV2MmlscWJpYkdmTVBfRS1aOGE2d0dRY2dSejFR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月18日 島根県雲南市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1pQWN0VGJzRjdrLUZwVE5IMXhxVlUyNDFqcm5HRXNBUnVMaVdSY2NJREticDRmeHBSN05FMDZyUnI1TEI3SUF6c3VnaVBsemF3cVRjUFdMeHZqdlk?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"島根県","count":3},{"pref":"新潟県","count":1},{"pref":"長野県","count":1},{"pref":"群馬県","count":1},{"pref":"東京都","count":1},{"pref":"宮城県","count":1}];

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
        <span>対象期間: 2026年12月18日</span>
        <span>·</span>
        <span>公開: 2026-12-19</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={8}
        periodLabel={"2026年12月18日"}
      />

      <h2>概況および主要事案の分析</h2>
      <p>本報告対象日である2026年12月18日に集計されたクマの出没件数は全国で計8件である。都道府県別の内訳は、島根県が3件と最も多く、次いで新潟県が1件、長野県が1件、群馬県が1件、東京都が1件、宮城県が1件となっている。冬期にあたる時期ではあるものの、依然として本州の広域において目撃や痕跡に関連する情報が記録されている。</p>
      <p>本日の主要事案としては、宮城県仙台市において民家でクマが犬を襲った可能性が報じられた事案が挙げられる（※1）。人身被害そのものは記録されていないものの、民家敷地という人の生活圏至近において飼育動物に対する危害が発生した疑いがあり、警戒を要する事案である。また、長野県飯田市では中学校の近隣道路を横断する個体が報じられたほか（※2）、島根県雲南市ではバス停留所付近において親子連れとみられる成獣と幼獣の計2頭が同時に確認される事案が記録されている（※3）。これらの事案はいずれも生活インフラや居住地域に直結する空間で発生しており、空間管理上の注意が必要である。</p>
      <h2>地域別の出没状況と詳細動向</h2>
      <h3>東北地域</h3>
      <p>東北地域では宮城県で1件の報告があった。仙台市内の民家において、クマが犬を襲った可能性が報じられている（※1）。発生日は不明であり報道日としての記録であるが、家屋や庭先といった私有地内への進入および飼育動物への接触が疑われており、人の居住空間に対する直接的な接近傾向が示されている。</p>
      <h3>関東地域</h3>
      <p>関東地域では群馬県および東京都でそれぞれ1件の出没が記録された。群馬県渋川市北橘町下南室ではクマ出没の可能性が報じられた（※4）。東京都日の出町大久野においてもクマの出没が報じられている（※5）。いずれも人的被害の発生は報告されていないが、生活圏や集落に隣接する区域において個体の存在が感知されている状況にある。</p>
      <h3>中部地域</h3>
      <p>中部地域では新潟県と長野県で各1件が記録されている。新潟県南魚沼市君帰では、子熊と思われる動物が目撃された（※6）。長野県飯田市では飯田西中学校近くにおいて、熊が道路を横切ったと報じられている（※2）。飯田市の事案は発生日が不明の報道事案であるが、教育施設近隣の道路という通学や日常移動に用いられる動線上に個体が進入した事例として留意される。</p>
      <h3>中国地域</h3>
      <p>中国地域では島根県雲南市において計3件の報告が集中した。雲南市三刀屋町多久和の市民バス福谷バス停付近では、午前9時半ごろに成獣1頭および幼獣1頭の計2頭が目撃された（※3）。同じく三刀屋町多久和でのクマ出没（※7）や、雲南市内での出没情報（※8）も同日に報じられており、これらは同一地域内における一連の出没動向を反映していると考えられる。公共交通の停留所周辺での親子熊の確認は、住民の待機・歩行時における遭遇懸念を伴う事象である。</p>
      <h2>本日の出没事案一覧</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">記録ID</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市町村</th>
              <th className="px-3 py-2">場所</th>
              <th className="px-3 py-2">事案内容</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">（※1）</td><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">仙台市</td><td className="px-3 py-2 text-xs">民家</td><td className="px-3 py-2 text-xs">民家でクマが犬を襲った可能性が報じられる（発生日不明）</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※2）</td><td className="px-3 py-2 text-xs">長野県</td><td className="px-3 py-2 text-xs">飯田市</td><td className="px-3 py-2 text-xs">飯田西中学校近く</td><td className="px-3 py-2 text-xs">中学校近くで熊が道路を横切ったと報じられる（発生日不明）</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※7）</td><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">雲南市</td><td className="px-3 py-2 text-xs">三刀屋町多久和</td><td className="px-3 py-2 text-xs">三刀屋町多久和でクマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※8）</td><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">雲南市</td><td className="px-3 py-2 text-xs">記載なし</td><td className="px-3 py-2 text-xs">クマ出没情報</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※4）</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">渋川市</td><td className="px-3 py-2 text-xs">北橘町下南室</td><td className="px-3 py-2 text-xs">北橘町下南室でクマ出没の可能性</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※5）</td><td className="px-3 py-2 text-xs">東京都</td><td className="px-3 py-2 text-xs">日の出町</td><td className="px-3 py-2 text-xs">大久野</td><td className="px-3 py-2 text-xs">大久野でクマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※6）</td><td className="px-3 py-2 text-xs">新潟県</td><td className="px-3 py-2 text-xs">南魚沼市</td><td className="px-3 py-2 text-xs">君帰</td><td className="px-3 py-2 text-xs">子熊と思われる動物を目撃</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※3）</td><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">雲南市</td><td className="px-3 py-2 text-xs">三刀屋町多久和 市民バス福谷バス停付近</td><td className="px-3 py-2 text-xs">午前9時半ごろに成獣1頭・幼獣1頭を目撃</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <h3>季節要因と活動特性</h3>
      <p>12月中旬という季節区分において、新潟県南魚沼市では子熊と思われる動物の単独目撃（※6）、島根県雲南市では成獣と幼獣の複数頭の同行（※3）が確認されている。幼獣を伴う成獣や未成熟な個体が依然として野外で活動を継続している実態が記録から示されている。</p>
      <h3>餌資源と誘引状況</h3>
      <p>本日の記録において特定の自生堅果類等の植生状況に関する直接の記録は存在しないが、宮城県仙台市では民家の敷地内で飼育動物が襲われた可能性が報じられている（※1）。生活圏周辺における誘引物や飼育環境への接近に対しては十分な配慮が必要であることがうかがえる。</p>
      <h3>人口圏接近度と安全対策上の示唆</h3>
      <p>本日に記録された事案の多くは、民家（※1）、中学校周辺の道路（※2）、バス停留所付近（※3）など、日常的に人が利用する空間に近接している。特に雲南市三刀屋町多久和の事案群（※7・8・3）のように、同一地域内で重複して情報が寄せられるケースでは、個体が一定期間その周辺に滞在している可能性が想定される。通行時や待機時における視認性の確保や情報把握が重要となる。</p>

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
          <dd>2026年12月18日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-19</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-19</dd>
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
