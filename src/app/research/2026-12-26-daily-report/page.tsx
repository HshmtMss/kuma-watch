// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月26日 / mode: daily-report / 生成日: 2026-12-27
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-26-daily-report";
const TITLE = "2026年12月26日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月26日に報告されたクマの出没事案は全国で計9件であり、栃木県、山口県、秋田県で各2件、福井県、宮城県、長野県で各1件が確認された。山口県宇部市における複数頭の群れとみられる目撃や、各地域での生活圏・集落近接域における出没状況について詳細な動向を整理し、空間的な特徴とリスクを分析する。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-27",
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
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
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
      "title": "2026年12月26日 山口県宇部市 休耕田の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9DRDAyWmcxdDFCbXJaMkx2RXl2YWU5ZVRPWnRhSUZtTUsyWTRXM1NXRUpkQzZHc3BYMFlMWlBEdlkzemd4enQwMVhLb3dGS284dFczZGdwazN0cXJRTVNZ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 山口県宇部市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQRWNxWUVRMjM5WnQ3Z3o1cnhIMkY5cktVaFR1b19wZkkwb1V6bnl2NFVjdk5VRUJ5N0dYMFNqcDF0VktZTnJJMHFaeThDSjV2d2cydXNNRlg3bElTQ1gtdUVlbVNVSXl5RGZqTkM2ai1pNUw5UDFJOUtiN2VabWR3VF9yd1ItU0RoSDZFa2NB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 秋田県小坂町 上向の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOOENFT2ZMUnptUkFxZE51YjdDSmJ6anFqaWFaa1ZPa2ZSWE11Wkx1MFVHV2R0MjJYbHhaekdmZmtBN0swYVpVZTZvS0k1Qktsa3RTanRsN1JiLWFHV1J6QTdaOGN0Rl9UbGpsUDBqc24yWktOVjF5ZXlPLTZURHdxYWNneHdPVjk2Tlo2VzgwOEszM3ZZUWtiVU93ZGTSAaIBQVVfeXFMT1lEVE1XRHFlbnlKLVgyV2dtQm52cC1sdGJHTjZyU1pZNEtqMzI2b0VNYkhHN2N3MGp6ckZzMUxBRnlOYzQyZGp6V2toZmJ3WjBSS1hLMjYxZ2tjMkp2VGFMbVNHemtCOXF1cENLSnljckt2M0tDZGRNSU4zeEI5d2lmWjBXLWZCTDJMRVIycTR5cWdsZVQ5aV9SSWxUOVdjbExR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 秋田県秋田市 桜ガ丘1丁目の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNVm96cmtzbmdpR1pCR3lQVEtjYlJyN2F6alhXYXVwWWI1Q041WFdZR0hBM3hxaHF5RF9FVFlaRUQ3dDhCOUs3THlQelNLYTBSVlJzSWliY1I2QmcyX25aa0tKUDNFYVROLW12U3BMSGdsQWhXS2pFS0VjYTI3MjVhMlVHanplOF9HOGdhVmNVRHBpQWhsRnpENXdhVHTSAaIBQVVfeXFMT25Ga2Izc0dGbDhUcWhvNndYSVppTk5zVkc5bEVJOXlXd09uZVlMQXh6TUtlY1I1RU5XVGc5eXJtLVVSbm1UMjd6YTBjWWdsd1d0dGdqeC1XdEtnWXNaaVdYeDlqNDhZODd2enJxNEJ5V2FBdDlJUjgyODFYYUo3UGI3aTBmU2FoVVk0STl3ODZGWUVzQ2o1TmpFdWxEWmJCeFBB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 宮城県仙台市 泉区松森台の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOZDk1T1JkRGJMRl9zcDFudnJlSU5HS3B5eXRPbEQtdE1JUTUwY2EtMWw5ZFVSclJCclBaWGZJdlRwOHFwVkVBR0RNRHhuSTJDRHI1N0FJdUd4YU93WEhiVmJVa2RMZ1BDOWNENFZMMW1ZYVhsZEUtaEh3S2ZYbl80Z2l4MDA1ZUtQaXZzallPYV9BenNMQWIteWx3MkHSAaIBQVVfeXFMT0Q2RGFrT0dXd2tWSUVUUlRXWGtnNjlxNjBQMnhjZmNWSkowX1F2UWlCdEJFMlRuTWpFTUVPYUJrZ0ZYY3otZ2M4clNtaEVYbUExT3U5NjVoUUNZM2Y5eHZrVWRETW5rQzBnVlJNOUJmcW56czJDRHJITk44SE9QUFZsQzdUUEZzWlRhclUyQzV6NzJ4dEhuYWlmcEpMQ1lQMFh3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 栃木県佐野市の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月26日 栃木県佐野市 閑馬町の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月26日 福井県あわら市 山十楽の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOOHhJdHF5SFNQakxQRk1ZRWNwSVU3MkNhMEdiZUVOUGY3UmI1SkRZX09fdDhMX2o1VmxLeHRWd0d4U09OV1hzM1Jpd1lORWVXNmRTSEUtcTh2c1pveGJOenBybkZnbnl0LVVRN0FPWTg2aG92YmJpQzh5ODJySnlQSGRkVzlWdFc2Yi1vYndYNU4xRHo1ZnFkZWVycWTSAaIBQVVfeXFMTU5MdEZ3QkQtWmt5MHJMa2N6TVNXX05FYzEtMG8wbUQ0ekQ5b2p6dkF3WjA4X3FKdVhYTmpsTllFcGFnRVRIcml4Z3g1V0tIZ05YczZDdDBNLTViMm9EVFFmRi16VS04a3ZlNTlqNEo2NXJvcVJ5S0Zzd0x0RVViMGxkSjgxSHV1MWp4cnduNDdZMEJoX3kxNUJaM1plTUFtVXh3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月26日 長野県駒ケ根市 赤穂の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPRnZ4UFV5eVhySWd3aXlXLVhxRjI4NXZxejVyRXhtcC16OVdYYkxzejBBQVdPdnFMdTNxOFc4UGZTMkR1dmRWWGhHTFdQMXQ1YXJxRzJ4ejBaTEFjWENHSExHb3JfZzdYX18zNkVmUUZncUZpNkk2RFlkaF9ITzRaREpzbEl0Q0JmQnFkamsteldVdm5PZTlqa2pzbU3SAaIBQVVfeXFMTWotT1RqZFY4ZV9aSXByQ3VIQWhsZGFoNzMyU3NMZmFreUpZRnhsYTNiTWI3d1dOdjFFSENoQm9XWkxDbzc5THp0aFR5cTJVQzFHN2sxZkJ1TndjWkdGTkJFbTAtcXpkR0ZBWlRQQmhvR3ZFSC1kMDJLb1pBd094dDAwOWdkVF9xU1lhcHRpblIwQTg1SnpLX3lmV0RQRVlQelB3?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"栃木県","count":2},{"pref":"山口県","count":2},{"pref":"秋田県","count":2},{"pref":"福井県","count":1},{"pref":"宮城県","count":1},{"pref":"長野県","count":1}];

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
        <span>対象期間: 2026年12月26日</span>
        <span>·</span>
        <span>公開: 2026-12-27</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={9}
        periodLabel={"2026年12月26日"}
      />

      <h2>概要と当日の主要動向</h2>
      <p>2026年12月26日の集計対象期間において記録されたクマの出没件数は、重複事案の整理後で総計9件となった。都道府県別の内訳は、栃木県2件、山口県2件、秋田県2件、福井県1件、宮城県1件、長野県1件である。本日の動向として特筆されるのは、山口県宇部市において体長1メートルから2メートルのクマとみられる動物が4頭から6頭というまとまった群れで目撃された事案である。また、東北地方および関東地方、中部地方の各地点においても、市街地近接部や集落周辺の公共施設近傍などでの出没が確認されており、積雪期および冬期にあたる時期における活動動向が各地で観測されている。</p>
      <h2>主要事案の分析：山口県宇部市における複数頭目撃</h2>
      <p>本日報告された事案の中で最も注目される記録は、中国地方の山口県宇部市において発生した複数個体の同時目撃事案である。宇部市の休耕田において、体長1メートルから2メートル程度のクマとみられる動物が4頭から6頭目撃されたと報じられた（※1・2）。通常、単独行動を基本とするクマ類において、成獣を含む複数頭が同一地点にまとまって出没する事案は非常に特異な事例である。目撃場所が休耕田という開けた環境であり、複数頭が一度に視認されていることから、個体群の構成や周辺環境への依存度を含め、現地での慎重な動向監視が求められる状況となっている。なお、この事案に関しては報道日が発生日と同一日として処理されているものの、詳細な発生日は不明と報じられている点にも留意が必要である（※1）。</p>
      <h2>地域別の出没傾向と空間特性</h2>
      <h3>東北地方：秋田県および宮城県における動向</h3>
      <p>東北地方では計3件の出没が確認されており、内訳は秋田県2件、宮城県1件である。秋田県内では、鹿角郡小坂町上向（※3）、ならびに秋田市桜ガ丘1丁目（※4）においてクマの出没が記録された。小坂町上向における事案に加え、秋田市桜ガ丘1丁目のように住居表示が整備された住宅密集地域近傍における出没がみられる点は、人口圏への接近度合いの観点から警戒を要する。また、宮城県においては仙台市泉区松森台においてクマの出没が報じられている（※5）。仙台市泉区松森台も丘陵地に広がる住宅街であり、都市周辺部や丘陵部の境界領域においてクマの出没が確認されていることが示されている。東北地方の事案はいずれも2026年12月26日に確認されており、冬期においても生活圏周辺での遭遇懸念が継続している。</p>
      <h3>関東地方：栃木県佐野市における集中</h3>
      <p>関東地方では栃木県において計2件の事案が計上されている。いずれも佐野市内における記録であり、同市閑馬町の閑馬駐在所付近でのクマ目撃事案などが含まれている（※6・7）。閑馬町のように駐在所が存在する生活動線上での出没は、日常的な人の往来と動物の行動域が交差していることを如実に示している。佐野市内での記録は同一自治体内で複数報告されており、地域内の特定の谷筋や河川沿い、山裾の集落周辺においてクマの移動経路が存在している可能性を示唆している。</p>
      <h3>中部地方：福井県および長野県における動向</h3>
      <p>中部地方では、福井県で1件、長野県で1件の計2件が記録された。福井県ではあわら市山十楽においてクマの出没が確認された（※8）。また、長野県では駒ケ根市赤穂においてクマの出没が報じられている（※9）。両地点ともに山林と農地や集落が接する中山間地であり、12月下旬という時期でありながら、個体が活動を維持し、人里周辺の空間に出現している状況が示されている。</p>
      <h3>中国地方およびその他の地域</h3>
      <p>中国地方では、主要事案として取り上げた山口県宇部市での2件の記録が該当する（※1・2）。一方、北海道、関西地方、四国地方、九州地方の各ブロックにおいては、本日付の出没記録は報告されていない。全国的な出没分布としては、東北から関東、中部、中国地方にかけて点在する形となっており、特に特定地域に極端に集中する傾向は見られないものの、各地域で生活圏に近い場所での出没が継続している。</p>
      <h2>2026年12月26日 出没記録一覧</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">記録ID</th>
              <th className="px-3 py-2">対象地域</th>
              <th className="px-3 py-2">出没地点・環境</th>
              <th className="px-3 py-2">記録内容の要約</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">（※8）</td><td className="px-3 py-2 text-xs">福井県あわら市</td><td className="px-3 py-2 text-xs">山十楽</td><td className="px-3 py-2 text-xs">地域内でのクマ出没報告</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※1・2）</td><td className="px-3 py-2 text-xs">山口県宇部市</td><td className="px-3 py-2 text-xs">休耕田</td><td className="px-3 py-2 text-xs">体長1〜2メートルのクマとみられる動物4〜6頭の目撃（報道日基準）</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※5）</td><td className="px-3 py-2 text-xs">宮城県仙台市</td><td className="px-3 py-2 text-xs">泉区松森台</td><td className="px-3 py-2 text-xs">地域内でのクマ出没報告</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※3）</td><td className="px-3 py-2 text-xs">秋田県小坂町</td><td className="px-3 py-2 text-xs">上向</td><td className="px-3 py-2 text-xs">地域内でのクマ出没報告</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※4）</td><td className="px-3 py-2 text-xs">秋田県秋田市</td><td className="px-3 py-2 text-xs">桜ガ丘1丁目</td><td className="px-3 py-2 text-xs">市街地・住宅地近接部でのクマ出没報告</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※9）</td><td className="px-3 py-2 text-xs">長野県駒ケ根市</td><td className="px-3 py-2 text-xs">赤穂</td><td className="px-3 py-2 text-xs">中山間地・集落近傍でのクマ出没報告</td></tr>
            <tr><td className="px-3 py-2 text-xs">（※6・7）</td><td className="px-3 py-2 text-xs">栃木県佐野市</td><td className="px-3 py-2 text-xs">閑馬町（閑馬駐在所付近）ほか</td><td className="px-3 py-2 text-xs">駐在所近傍等を含む地域内でのクマ目撃報告</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <h3>季節要因と活動性の継続</h3>
      <p>12月下旬は一般にクマの冬眠導入期に該当する時期であるが、本日記録された9件のデータが示す通り、東北の積雪寒冷地から中国地方に至るまで、依然として明確な出没が確認されている。気温低下や環境変化にかかわらず活動を継続している個体が存在することを示しており、冬期であっても遭遇リスクが完全に消失するわけではない点に留意が必要である。</p>
      <h3>餌資源と土地利用（休耕田・生活圏環境）</h3>
      <p>山口県宇部市で確認された休耕田における複数頭の出没（※1・2）は、管理が行き届かなくなった農地や休耕地が野生動物の隠れ場所や移動経路、あるいは残存する植物資源等の採食環境として機能している可能性を示唆している。山林から人里への移行帯に位置する耕作放棄地や休耕田は、見通しが悪化しやすいため、野生動物の滞在を誘引しやすい環境要因となり得る。</p>
      <h3>人口圏接近度と遭遇リスクの評価</h3>
      <p>秋田市桜ガ丘1丁目（※4）や仙台市泉区松森台（※5）、栃木県佐野市閑馬町の駐在所付近（※7）のように、住宅地や警察施設等の公共インフラ近接域での出没が複数記録されている。これらの地点は日常的に市民が利用する生活空間であり、朝夕や夜間のみならず、偶発的な至近距離での遭遇事故につながる潜在的リスクが極めて高い。冬季であっても生活圏境界部における警戒体制の維持が重要である。</p>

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
          <dd>2026年12月26日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-27</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-27</dd>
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
