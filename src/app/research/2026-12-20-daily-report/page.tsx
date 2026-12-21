// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月20日 / mode: daily-report / 生成日: 2026-12-21
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-20-daily-report";
const TITLE = "2026年12月20日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月20日における国内のクマ出没事案は総件数3件が記録され、新潟県で2件、京都府で1件が確認された。本レポートでは収集された記録に基づき、中部および関西地域での出没状況および移動傾向を整理し、リスク分析を実施する。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-21",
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
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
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
      "title": "2026年12月20日 新潟県魚沼市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMieEFVX3lxTFBOZGNJU2ZubFlWUkw1bDYydURrbHZLb2JDNWRhV2FkWWRmQWo1amhEU253MjhvaTIzSEE5Q3drSlRzeHMwTllqMFh0MVl1LVFWZl9KZVEyNWRsZFl3Wk03VVJLTkJBWldRLWdfaFVFY2w5RURHSWRNZ9IBfkFVX3lxTFBPWXRmczc2UjF2d2ktRHZ6SGh5N0RHaWphMm80QXpjNFF0TVF2N2t6WkVacVNxY3d4QnNSOFdITU9zN2t4SWJXOThveDhqRjRFNTBDNlBXb1NkR19fS2dCdl82Ymw2Sm1JejhmdE9fUFFjd3VKTjJCQUtFMkxJUQ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月20日 新潟県魚沼市 堀之内竜光地区の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月20日 京都府京丹後市 久美浜町出角の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOSU10ZkROVkhSOU41VnpMc2lhSURjSlhVZ3RrcWN0ZmU4WkV2amptRVFHMlBMUnRjckFoTGtzSVVxMnVNdUhua2p4YkVleDhveDl5RUg2Yk8zcXBkM0pWdzRHT1RhN1JQdFRBUHVYU0NyVWRaS0V3NUU5Rmo2UDdad0VjYkdscUhFWnE2UkVEVlhPUDlqUElOcnB5eEnSAaIBQVVfeXFMT1NKSGg1MjR3amIwb05uTzJpNXFSdjF6ZktqdzVKRGt1ZFBJNjBHaUE2U1JkYmpGTEFSazJwRzZJU3dnT0JUWEtfakFocWxWeHhLY2ZXNkFZSWlfSFZyeEtDc1AyTDN4Ym9OMllscUw3Tm5TdV9waFFwdlRKMmF3Wkk4eGE0SHVfVkxXVks2Mm50d1VmYXBRX2ZKVVNBUDRaZWVn?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"新潟県","count":2},{"pref":"京都府","count":1}];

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
        <span>対象期間: 2026年12月20日</span>
        <span>·</span>
        <span>公開: 2026-12-21</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={3}
        periodLabel={"2026年12月20日"}
      />

      <h2>1. 概要および集計結果</h2>
      <p>2026年12月20日に対象地域で集計されたクマの出没件数は総件数3件であった。都道府県別の分布としては新潟県が2件、京都府が1件となっており、特定の地域において事案が集中して報告されている。人身被害や緊急銃猟に関する具体的な記載は確認されていないものの、交通動線を含む生活基盤周辺での目撃が含まれており、生息域と人口圏の境界部における動物の動向を正確に把握することが重要である。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">報告自治体</th>
              <th className="px-3 py-2">詳細地点</th>
              <th className="px-3 py-2">記録概要</th>
              <th className="px-3 py-2">記録ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">新潟県</td><td className="px-3 py-2 text-xs">魚沼市</td><td className="px-3 py-2 text-xs">記載なし</td><td className="px-3 py-2 text-xs">熊目撃情報</td><td className="px-3 py-2 text-xs">（※1）</td></tr>
            <tr><td className="px-3 py-2 text-xs">新潟県</td><td className="px-3 py-2 text-xs">魚沼市</td><td className="px-3 py-2 text-xs">堀之内竜光地区</td><td className="px-3 py-2 text-xs">県道23号線上で目撃。西の山の方へ移動</td><td className="px-3 py-2 text-xs">（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">京都府</td><td className="px-3 py-2 text-xs">京丹後市</td><td className="px-3 py-2 text-xs">久美浜町出角</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※3）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. 主要事案の確認</h2>
      <p>本集計期間において、人的被害の発生や自治体・関係機関による緊急銃猟の実施が明記された事案は記録されていない。また、大規模な商業施設や過密な都市中心部への侵入事案も報告されていない。ただし、幹線インフラである道路上での目撃が確認されており、交通網と野生動物の活動空間の交錯という観点から注意を要する事案が含まれている。</p>
      <h2>3. 地域別の出没動向</h2>
      <h3>中部地域（新潟県）</h3>
      <p>中部地域においては新潟県魚沼市から2件の目撃情報が報告されている。魚沼市における目撃情報として1件が記録されており（※1）、同市内の堀之内竜光地区では県道23号線上でクマが目撃された事案が確認された（※2）。後者の事案では、クマが県道23号線上で目撃された後、西の山の方へ移動した動態が記録されている（※2）。交通インフラである県道上を横断または一時的に利用し、その後山林方面へと退避した過程が示されており、山林部と道路空間の隣接領域における活動傾向が示されている。</p>
      <h3>関西地域（京都府）</h3>
      <p>関西地域では京都府京丹後市久美浜町出角においてクマの出没が1件記録されている（※3）。久美浜町出角という具体的な地区単位での出没が報告されており、地域内における局所的な生息域周辺での行動が示唆される（※3）。詳細な移動経路や行動特性に関する追補記録は含まれていないものの、同地域において確実に出没が生じていることが確認される。</p>
      <h3>その他の地域（東北・関東・中国・四国・九州・北海道）</h3>
      <p>東北地方、関東地方、中国地方、四国地方、九州地方、および北海道の各地方においては、本集計日におけるクマの出没事案は記録されていない。記録の有無は対象日における観測データに基づくものであり、各地方において事案の集計値は0件である。</p>
      <h2>4. リスク評価</h2>
      <p>本分析対象期日における記録全体の傾向を踏まえ、季節要因、餌資源、人口圏接近度の観点からリスク評価を行う。</p>
      <h3>季節要因の観点</h3>
      <p>12月下旬という時期において、新潟県魚沼市および京都府京丹後市という本州の複数地点においてクマの出没が確認されている（※1・3・2）。冬季に差し掛かる時期であっても完全に活動が停止しているわけではなく、降雪環境や気温環境の変動下においても個体が体外活動を継続している実態が記録から裏付けられる。</p>
      <h3>餌資源の観点</h3>
      <p>記録上、農作物への食害や特定の餌資源に対する採食活動に関する直接の記載は確認されていない。しかしながら、魚沼市堀之内竜光地区において西の山の方へ移動したという行動記録から（※2）、山林部と平野部・インフラ空間との間を移動する過程で目撃されたことが読み取れ、移動経路周辺における環境要因が個体の移動誘因となっている可能性が考えられる。</p>
      <h3>人口圏接近度の観点</h3>
      <p>魚沼市堀之内竜光地区では県道23号線上という公道上で目撃が発生しており（※2）、車両等の通行空間と個体の移動動線が直接交差している。人身被害そのものは発生していないものの、道路交通網や集落周辺といった人間活動圏への物理的な接近は現に生じており、移動先である山林方面への追跡把握を含め、接近リスクが存在していることが示されている。京丹後市久美浜町出角においても地区単位での出没が確認されていることから（※3）、生活圏付近における継続的な警戒体制の維持が重要である。</p>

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
          <dd>2026年12月20日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-21</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-21</dd>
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
