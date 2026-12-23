// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月22日 / mode: daily-report / 生成日: 2026-12-23
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-22-daily-report";
const TITLE = "2026年12月22日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月22日に確認されたクマ出没事例は全国で計7件であった。東北・関東・関西・中国の広範囲で各1件ずつの出没が記録されており、町道や交差点、河川周辺といった生活インフラ周辺での目撃が含まれることから、冬季における活動動向と空間的特徴について報告する。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-23",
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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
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
      "title": "2026年12月22日 福島県大熊町 大熊町大字夫沢字南台の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月22日 滋賀県大津市 伊香立途中町の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月22日 島根県益田市 益田市波田町の久保溢川付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月22日 神奈川県松田町 湯の沢地区の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月22日 宮城県石巻市 北上町十三浜丸山の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNVWhTQjBsNjRjNEp0Tkx5ekhkajM0aGtZVUF1QnhwU3lvU3ZYalVDdE1FTlNJa2dleklTN2M4MmZzWUhnRUdpbFpVek5rQXBhUlJPck8zVjlpOGNYT2xzdlR3WmVISVBQbXQ1TFJyV29PaVluM2EweTRUVUZxQVk4N3JxNXZEY3F0VFpKOF9EZVNCaGlhUnVUZEQ3UzHSAaIBQVVfeXFMTkk0b0JHdlhrRlBCdzhUdUdlV0M4eVAwdVpwMVhXOHNlZkYxYjMxRVZ5b1drSlZ1RnpMUWU2QmlDaTZrY2R0WU8welRRUDFWQTFZYnpGZS1GbG5GME9rY2xYYnpyNHNDVUJMSlEtOXl4SC1IVWtwNzBNUGJ0UXAzMXdtcXlMbnFwWFI4UTFiNGhRMHJQV0RMWXFzRzAwNjZuaDFn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月22日 奈良県五條市の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月22日 和歌山県有田川町 粟生の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPY2V6S1NXSEFwdGoybkNhQ3pJUm9BaHh0bWswQTlxTjY5Uklyb1dTYXVDR0tQQXR0dkE3eDlTdVlTWmNab25rdmhpMXNZSUZ2SVZWMElBNmNMMm1PMGJQVDVyNnNNVXNyZUJYckdqdjlTTXh3MHZyc0dpd2F3ZXp6ZGRlbjFFRFROSVF1TjMwb1BJdnBFMTYwcEdOLXXSAaIBQVVfeXFMTzFpM2ZwWWE2OG10bzdSbXRGNkVTakY5NTdJWXRSSGE0WlR5bVVfWFBJaDJpc0tYUnBBb21tYXY3aGVHYkl5X0V3NDYzS1pScVJybTA2T1liMEJBa0ZrekFSYTFORGdfdlpOdnBnVFJrWnJKVEFCV0tCQUVWMWpHR0VsMy1vX3JFWDNTTHhWVXNyZjlfTlJUODNTVGJTcC1RaVBn?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"福島県","count":1},{"pref":"滋賀県","count":1},{"pref":"島根県","count":1},{"pref":"神奈川県","count":1},{"pref":"奈良県","count":1},{"pref":"宮城県","count":1},{"pref":"和歌山県","count":1}];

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
        <span>対象期間: 2026年12月22日</span>
        <span>·</span>
        <span>公開: 2026-12-23</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={7}
        periodLabel={"2026年12月22日"}
      />

      <h2>当日における主要事案の概況</h2>
      <p>2026年12月22日に報告された出没記録においては、人身被害や緊急銃猟に関する直接的な記録は確認されなかった。しかしながら、記録された全7件の事案のうち、町道や交差点といった道路交通インフラ、あるいは河川付近や茂みといった移動経路となり得る環境での目撃情報が複数含まれている（※1・2・3・4）。</p>
      <p>具体的には、福島県大熊町では町道の交差点付近で1頭が目撃され（※1）、神奈川県松田町でも交差点付近での出没が確認されている（※4）。また、滋賀県大津市では河川の茂みへの移動が記録され（※2）、島根県益田市でも自治会境界を流れる河川付近で正午ごろに1頭が目撃された（※3）。これらの事案は、住宅地や道路などの人口圏・交通結節点に近接する環境でクマが活動している実態を示しており、厳冬期に差しかかる時期であっても地域的な動線管理や監視が必要とされる。</p>
      <h2>地域別の出没動向と空間分析</h2>
      <h3>東北地方</h3>
      <p>東北地方では、宮城県で1件、福島県で1件の計2件が記録された。宮城県では石巻市北上町十三浜丸山においてクマの出没が確認されている（※5）。沿岸部を含む地域での出没記録であり、周辺の地形環境に応じた動向監視が求められる。福島県においては、大熊町大字夫沢字南台にて町道東51号線（町道東17号線戸の交差点から少し入った地点）でクマ1頭が目撃された（※1）。生活道路および交差点に近い空間での直接目撃事例であり、道路を通行する車両や歩行者への注意喚起が重要視される立地条件である。</p>
      <h3>関東地方</h3>
      <p>関東地方では、神奈川県において1件の事案が確認された。神奈川県松田町の湯の沢地区、寄入口交差点付近においてクマが出没している（※4）。道路交差点の直近における記録であり、車両の往来や地域住民の動線と交差するリスクが高い空間での事案といえる。局所的な出没ではあるものの、交差点周辺という特定地点での発生であるため、通行時における継続的な警戒体制が求められる。</p>
      <h3>関西地方</h3>
      <p>関西地方では、滋賀県で1件、奈良県で1件、和歌山県で1件の計3件が記録され、全国の中で最多の事案数が集約された。滋賀県大津市伊香立途中町では、クマが和邇川の茂みに移動する様子が捉えられている（※2）。河川沿いの茂みは野生動物の移動ルートや潜伏空間として機能しやすく、水系を介した移動経路上の警戒が必要とされる。奈良県五條市では、西吉野町小田において午前8時20分にクマの出没が確認された（※6）。朝の活動時間帯における記録であり、地域住民の日常的な活動時間と重なる点に留意する必要がある。また、和歌山県においては有田川町粟生において出没が記録されている（※7）。</p>
      <h3>中国地方</h3>
      <p>中国地方では、島根県において1件が記録された。島根県益田市波田町において、波田自治会と原自治会の境界付近を流れる久保溢川の周辺で、正午ごろにクマ1頭の出没が目撃された（※3）。滋賀県の事例と同様に河川周辺での目撃であり、水系周辺の環境が日中の活動や移動に利用されている状況が示唆される。正午という白昼の時間帯における確認である点も特徴的である。</p>
      <h3>中部・四国・九州・北海道地方</h3>
      <p>中部地方、四国地方、九州地方、ならびに北海道地方においては、2026年12月22日の対象データ内における出没記録は0件であった。ただし、記録が存在しない地域においても潜在的な生息域における個体活動の可能性は否定できないため、継続的な情報収集が必要である。</p>
      <h2>2026年12月22日の出没事案一覧</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">地域</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市区町村</th>
              <th className="px-3 py-2">発生場所・詳細内容</th>
              <th className="px-3 py-2">確認頭数・時刻等</th>
              <th className="px-3 py-2">記録ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">石巻市</td><td className="px-3 py-2 text-xs">北上町十三浜丸山</td><td className="px-3 py-2 text-xs">詳細情報なし</td><td className="px-3 py-2 text-xs">（※5）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">福島県</td><td className="px-3 py-2 text-xs">大熊町</td><td className="px-3 py-2 text-xs">大字夫沢字南台（町道東51号線交差点付近）</td><td className="px-3 py-2 text-xs">1頭</td><td className="px-3 py-2 text-xs">（※1）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">神奈川県</td><td className="px-3 py-2 text-xs">松田町</td><td className="px-3 py-2 text-xs">湯の沢地区 寄入口交差点付近</td><td className="px-3 py-2 text-xs">詳細情報なし</td><td className="px-3 py-2 text-xs">（※4）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">滋賀県</td><td className="px-3 py-2 text-xs">大津市</td><td className="px-3 py-2 text-xs">伊香立途中町（和邇川茂みへ移動）</td><td className="px-3 py-2 text-xs">詳細情報なし</td><td className="px-3 py-2 text-xs">（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">奈良県</td><td className="px-3 py-2 text-xs">五條市</td><td className="px-3 py-2 text-xs">西吉野町小田</td><td className="px-3 py-2 text-xs">8:20確認</td><td className="px-3 py-2 text-xs">（※6）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">和歌山県</td><td className="px-3 py-2 text-xs">有田川町</td><td className="px-3 py-2 text-xs">粟生</td><td className="px-3 py-2 text-xs">詳細情報なし</td><td className="px-3 py-2 text-xs">（※7）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中国</td><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">益田市</td><td className="px-3 py-2 text-xs">波田町（波田自治会・原自治会境の久保溢川付近）</td><td className="px-3 py-2 text-xs">1頭・正午ごろ</td><td className="px-3 py-2 text-xs">（※3）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <p>本日のデータ全体を分析すると、総件数は7件であり、特定地域への極端な集中は見られないものの、福島県、滋賀県、島根県、神奈川県、奈良県、宮城県、和歌山県と、本州の広域に分散して出没が確認されている。季節要因としては12月下旬という降雪や気温低下が進む時期でありながら、東北から関西・中国地方に至る各地域で地上活動を行う個体が確認されている点が挙げられる。</p>
      <p>空間利用の観点では、大熊町の町道東51号線（※1）や松田町の寄入口交差点付近（※4）のように、道路インフラに直接関わる出没が報告されている。これらは車道および歩行空間に近接しており、偶然の遭遇による突発的な接触リスクを内包している。さらに大津市の和邇川（※2）や益田市の久保溢川（※3）のように、河川やそれに伴う茂み環境での出没・移動が確認されていることも注目される。河川沿いは遮蔽物が多く、個体の移動ルートとして使われやすいため、河川周辺の茂みと道路・集落が交差する区域では人口圏への接近リスクが高まりやすい。</p>
      <p>時間帯としては、五條市での午前8時20分（※6）や益田市での正午ごろ（※3）といった日中・活動時間帯の記録が含まれている。冬季であっても日中に活動する個体が存在することを念頭に置き、河川周辺の茂みや道路交差点付近などの視界が遮られやすい場所におけるモニタリングと注意喚起を継続することが求められる。</p>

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
          <dd>2026年12月22日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-23</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-23</dd>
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
