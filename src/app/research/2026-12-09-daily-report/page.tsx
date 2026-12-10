// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月9日 / mode: daily-report / 生成日: 2026-12-10
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-09-daily-report";
const TITLE = "2026年12月9日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月9日に確認されたクマ関連事案は計6件であり、北海道2件のほか、東北、関東、中部、関西の各地域から各1件が記録された。人身被害は報告されていないものの、住宅敷地内や道路、浄化施設近辺といった人為的空間への接近が確認されており、厳格な監視体制の継続が求められる。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-10",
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
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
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
      "title": "2026年12月9日 宮城県白石市 住宅の敷地の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTFBfNk1zV01DLVBKSGstdVZmUnUxNFNTcko5blZ5RzBxekZDQUFlcElKaW9mNWdFejBmbEt6djhxY29QOVlfVUJmRGN5VkJxOEU?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月9日 北海道紋別市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1JVzNiZ2k3VHE1T1dqN09FTnJQSXhuMW1TeVFnd2ZGWWtlSm9HNV9laGlIMlc0ekxvVjVzb1Jobi0yd1RYbjg0RWVBY3EtZw?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月9日 群馬県渋川市 北橘町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1YNDI5UkhwZUFULWN4TnFSNXhnbExhcXJ5dk53NW91THU1MlpXakw3ZmpQTllyNVFtek5sVm5LUE5ENHE3YTVzdGk3Mk92Q0pJWDFiOE5oQ0tOZw?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月9日 兵庫県丹波市 市島町中竹田の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNMGI1NkpRaFpjOEdqU1RXUVJmMUlJakMwaU1RNVRVQjBHTjZ6TFEtZUFGLXZmY3EyZU13Mk9nb09WZUJSZGxGeF91WTZ5eUc1SUZMZmI1S1NqbUtNUmNCUlJPRThOSWhlQkxWRFJhQW1nbHFlREozYzhDaWpNMExWVVM1OVJwcTdJR1F3d3cwbnBIZVNsenZ0X0ZHejLSAaIBQVVfeXFMTXJrWm9Jc2ptNTlweEJCWGYzY3FNYXFIREZOdTQtR3p1enRjRzJOR2pvQnlEM3VKLW1TQkpyRmpmY1RteTJ4a1ZJdnRvaXFRMUZkbDJSTFVaME05bURJci1vajAwdFJEX2RFYVhnZ0FNckFMZldUWmpkaWNqRG9wT0F0eENxR2hjdUo1OWpGdjRtWmpqbmRhbWpyaHk0akg0aHZR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月9日 北海道士別市の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月9日 静岡県富士宮市 星山の出没情報",
      "url": ""
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"北海道","count":2},{"pref":"静岡県","count":1},{"pref":"群馬県","count":1},{"pref":"宮城県","count":1},{"pref":"兵庫県","count":1}];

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
        <span>対象期間: 2026年12月9日</span>
        <span>·</span>
        <span>公開: 2026-12-10</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={6}
        periodLabel={"2026年12月9日"}
      />

      <h2>総況と全国的傾向</h2>
      <p>2026年12月9日に対象となったクマ関連事案の総件数は6件である。都道府県別の内訳は、北海道が2件、宮城県が1件、群馬県が1件、静岡県が1件、兵庫県が1件となっている。地理的には北日本から近畿地方にかけて広域に分散しており、特定の地域に極端に集中する傾向は見られないものの、各地域において人為的な生活圏や交通インフラの周辺における出没が記録されている。</p>
      <p>本日の全記録において、人身被害の発生は確認されていない。ただし、目撃状況の精査からは、個体が住宅の敷地内に入り込む事例や道路を横断する事例、あるいは処理施設周辺に出現する事例などがみられ、人間活動の領域と野生動物の行動圏が重なり合っている実態が把握される。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">地域</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市区町村</th>
              <th className="px-3 py-2">場所・状況</th>
              <th className="px-3 py-2">事案内容・特徴</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">白石市</td><td className="px-3 py-2 text-xs">住宅の敷地</td><td className="px-3 py-2 text-xs">1頭目撃、インターホンで確認、けが人なし（※1）</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">紋別市</td><td className="px-3 py-2 text-xs">道路</td><td className="px-3 py-2 text-xs">道路を横断（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">渋川市</td><td className="px-3 py-2 text-xs">北橘町</td><td className="px-3 py-2 text-xs">子グマ目撃か（※3）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">兵庫県</td><td className="px-3 py-2 text-xs">丹波市</td><td className="px-3 py-2 text-xs">市島町中竹田</td><td className="px-3 py-2 text-xs">クマ出没（※4）</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">士別市</td><td className="px-3 py-2 text-xs">上士別町20線南20番地付近</td><td className="px-3 py-2 text-xs">8時20分、足跡確認（※5）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中部</td><td className="px-3 py-2 text-xs">静岡県</td><td className="px-3 py-2 text-xs">富士宮市</td><td className="px-3 py-2 text-xs">星山</td><td className="px-3 py-2 text-xs">星山浄化センター付近で目撃（※6）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>主要事案の分析</h2>
      <p>当日に記録された事案の中で、人間社会に対する安全管理上の脅威度が特に高いものとして、宮城県白石市で発生した住宅敷地内への侵入事例が挙げられる。本件では住宅の敷地内においてクマ1頭が目撃されたが、居住者がインターホンを通じてその姿を確認したことにより、直接の接触を回避し、けが人は発生しなかったと報じられている（※1）。屋内からの間接的な確認が功を奏して被害が防がれた典型例といえるが、個体が生活拠点の至近距離まで接近している事実は極めて重大であり、敷地周辺の環境管理に対する警鐘となっている。</p>
      <p>また、北海道紋別市では個体による道路横断が報じられており（※2）、交通網における偶発的な遭遇や交通事故の懸念を生じさせる事案となっている。同様に、静岡県富士宮市星山では星山浄化センター付近という公共インフラ施設に近接する地点で目撃が記録されており（※6）、人身被害そのものは発生していないものの、日常生活や社会基盤のすぐ傍らに個体が存在している状況が浮き彫りとなっている。</p>
      <h2>地域別の出没状況</h2>
      <h3>北海道</h3>
      <p>北海道においては計2件の事案が記録されている。紋別市においてはクマが道路を横断したと報じられている（※2）。車両が行き交う道路を横断する行動は、移動経路上に交通路が交差していることを示しており、ドライバーにとっても予期せぬ遭遇のリスクが生じやすい環境にある。</p>
      <p>一方、士別市においては、8時20分に上士別町20線南20番地付近で足跡が確認された（※5）。直接の個体目撃ではなく痕跡の確認であるが、朝の時間帯に明確な移動痕跡が記録されており、周辺地域における個体の徘徊実態を裏付けるデータとなっている。直接目撃された紋別市と痕跡確認の士別市の双方が示す通り、北海道内では異なる地域で生息活動が継続している。</p>
      <h3>東北地方</h3>
      <p>東北地方では宮城県白石市から1件の事案が記録された。住宅の敷地においてクマ1頭が目撃された事例であり、インターホンによる確認によってけが人は生じなかったと報じられている（※1）。山林と居住空間の境界が曖昧なエリアや、人家が点在する地域において、個体が敷地内深くまで入り込んでいる状況が客観的な記録から示されている。</p>
      <h3>関東地方</h3>
      <p>関東地方においては群馬県渋川市北橘町から1件の報告がある。同町において子グマが目撃された可能性があると報じられている（※3）。子グマの出没は、近傍に母グマが潜伏している可能性や、若齢個体特有の警戒心の希薄さに起因する人里接近のリスクを考慮する必要がある。</p>
      <h3>中部地方</h3>
      <p>中部地方では静岡県富士宮市星山において1件の事案が記録されている。同地の星山浄化センター付近でクマが目撃された（※6）。下水処理などのインフラ施設は敷地境界が広く河川や草地に隣接することも多いが、こうした公共施設周辺での目撃は、施設関係者や周辺住民にとって偶発的遭遇の危険性をはらむものである。</p>
      <h3>関西地方</h3>
      <p>関西地方では兵庫県丹波市市島町中竹田において1件の出没が報じられている（※4）。具体的な行動態様や個体数は記録されていないものの、地域名が特定された形での出没記録であり、集落や里山近接エリアにおけるクマの活動が継続していることが確認できる。</p>
      <h2>リスク評価</h2>
      <h3>季節要因</h3>
      <p>12月上旬という時期は、冬期に向けた個体の行動変化が生じる時期にあたるが、本日のデータが示す通り、北海道から近畿地方に至る広範な緯度帯で依然として活発な移動や出没が記録されている。特に午前8時20分という朝の時間帯に足跡が確認された北海道士別市の事例（※5）や、日中の報道事例などから、個体活動が完全に停止しているわけではないことが明確に読み取れる。</p>
      <h3>餌資源と行動様式</h3>
      <p>記録された内容からは、個体が住宅敷地へ侵入する行動（※1）や道路の横断（※2）、施設周辺の徘徊（※6）が認められる。これらは、採食行動や移動行動の過程で人間活動圏の内部または隣接域を選択していることを示唆している。群馬県渋川市で報じられた子グマの目撃例（※3）も含め、餌を求める探索行動や生活圏の移動が継続的に発生している様子がうかがえる。</p>
      <h3>人口圏接近度と今後の警戒事項</h3>
      <p>本日の出没地点はいずれも人間の生活圏や利用施設に極めて近接している点が特徴的である。宮城県白石市のように住宅敷地内に立ち入った事案（※1）、静岡県富士宮市の浄化センター付近（※6）、北海道紋別市の道路上（※2）など、日常的な人間活動と動線が重なり合っている。インターホンを通じた確認により負傷を防いだ白石市の例のように、屋外に出る前の周囲確認や、敷地境界における見通しの確保といった基礎的な安全管理が、冬期においても依然として重要であることを本日の記録群は示している。</p>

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
          <dd>2026年12月9日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-10</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-10</dd>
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
