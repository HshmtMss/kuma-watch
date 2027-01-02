// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2027年1月1日 / mode: daily-report / 生成日: 2027-01-02
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2027-01-01-daily-report";
const TITLE = "2027年1月1日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2027年1月1日に確認されたクマ関連事案は全国で計5件であり、青森県2件、山梨県1件、石川県1件、群馬県1件であった。本報告では東北、関東、中部の各地域で記録された出没や目撃、出没の可能性に関する情報を集計・整理し、その時空間的傾向とリスク特性を客観的に評価する。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2027-01-02",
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
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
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
      "title": "2027年1月1日 青森県八戸市 松館１９−１の出没情報",
      "url": ""
    },
    {
      "title": "2027年1月1日 青森県八戸市 松館田ノ平の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNMUJ4M0RDOFJYS2F5bnV2cVAycHpMZkFkcGlmQjFocmJ5SkxXQzNsZkg1NHpwd01CbEw4WkVvVmNka3Vha2IxMUFIRDczT0VXNEh6TjdzRkRKMEtPZ3p5SnR5ZWNITGpSeHRaUkYwbW9pNFRfc3Nvakd0WFppTkRHNHNUdVhWM05pTGpUY3pYS3BCQ0lpVVdmRjItakXSAaIBQVVfeXFMUHFMdUxrOU5KMFc1enBKcWl5UGwxNzB5NmdLNVpJeUsxdzVISkt6c0prYkxUd2t1eWhaMkEwVk5BQ1ljMmVrMHV2N25GdVZ6Ukh0YV9XNUxMMTdocGhYbHNOUUQ5TEtmajhqNDk0MmNUdUhfYmpEV25ncnFwUUtsMkdRRlVUS29rbVI1U1I1Y1BWcjNUdk5wbmQ0SnMzay1sUHJR?oc=5",
      "site": "報道"
    },
    {
      "title": "2027年1月1日 群馬県渋川市 祖母島の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOV3VLVjRSdXdtaTRxV2hJc2FUMFNfNFpmUm5mT1k2TWZSQ2tMRVVfaW5pRGFNX19VNUl4dy1oU1hnU09HWGRmZkg1cGtJSjVwQzE0TWNjWWZuemYtSVlvVzU5el80TkMzNmJpMGNQSGZFeGFuV2F2NmxHRDdYSkFjR3RFMjNqV3hHeGdkMkVqVGVlWWdnWHRMLW0zb0PSAaIBQVVfeXFMT1YtaU5TUnkzZG1BaEpsakI5aEtBbWJOdXppNUl4YW1KTWlMYXUzdEZKQy1BM1ViUHA4LUVqM2lQallTVkVlcE5WclVxT2J6RFVNcWlNMFEyczlTeGRNR2U0T1RQMDY3Q3R0M2JLOHd2LXdPb3RJdzVWbktrLTFtQl9SSk03cVFOLWdiendBbVVhRTRxUzRMc2o2Tzk1ZnNjRktn?oc=5",
      "site": "報道"
    },
    {
      "title": "2027年1月1日 山梨県身延町 身延の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxQZ2habDJ1Q2U4VzFaeS1nTEpQOFM0cEZNMmZXc214aW5vMndBU3NYcmNuaUlSeXhwSDM4emVrMlNXTDduRDhvZUpHd0hwTXhyMFMzWE81TVZ5azFZalFMb3FPdFdDY2RLMmdHd0R4VDVENjRFMmNFeFljX2FNcVEwT2cxNkhYM09Va2lwRFpZLW9zcWp5TUYtQWFqZV9KVzRwVmhkNFJLbTNYempteTR3bHpLYktoTWRVQ3M5eDFJQVU3cVdUaDlqRGp2TWdoTmU4ZFlzSnVqTEZXeVhLUTUybFN0dlpQX2JMTGp3c2NWR19id9IBogFBVV95cUxQWEpIbWw2Q0NsMVlKUFE3UW1mZk1vSnVYc3JZV0FtajdnNnVNTTZfOVpvdVdGR3E3MGhPTkp5dlF1ZVk2d3pCYWFvV1VLZlpBaWRrdWJaOWF5aktUanFyemNPYmxiMmRXVnlnOFJlTkJQZlVWZmZNTUxidTZZNDJTMTRyZVRPVnBFc3NFY3pHTnZhUmZWU2hMR2RVeklkeTQ2dGc?oc=5",
      "site": "報道"
    },
    {
      "title": "2027年1月1日 石川県七尾市 山崎町ヌの出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQcEtMNE1hMEZEbkQyYkFxbHJUNnhhV2FkSVRtYzhpSnRTR3ZrbmQ0OUp4NEFkQWhEX1h0X2JWWXBBQXpLMVAzZGtEcC1CUHg5eHBlSlpDVkV1UE9tNGVQbU9YZENETWNSVjNFZVN0YkNMVHhWY2x5NzAwNjJRNnBRLVo4Z0tHYnFmWFRTQVBpVHBFUHNRMmliVjNWbHbSAaIBQVVfeXFMUEdmU1p5SnJTX1hGVmZvWDdOYUV4czFHMlJHeEpUazJOU3lJVGNUaHdBdkRVbjI1cEdtLUJQeVhKLVpjMDVTczhyYnFsTXVtOXVDb1BqTllRZFdyZE4zLUNYX2NkY2t5MEZyRS1zWlYwY3pfMndQV3FXbzRxa1BHa0hkM3c2Vnk4LU5xNGZoSGRSS04tdVJzWUpuRnFQMlpIMTFB?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"青森県","count":2},{"pref":"山梨県","count":1},{"pref":"石川県","count":1},{"pref":"群馬県","count":1}];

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
        <span>対象期間: 2027年1月1日</span>
        <span>·</span>
        <span>公開: 2027-01-02</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={5}
        periodLabel={"2027年1月1日"}
      />

      <h2>全体概要および主要事案の分析</h2>
      <p>2027年1月1日の集計対象期間において記録されたクマの出没・目撃等の総件数は5件である。都道府県別の内訳は、青森県が2件と最も多く、次いで山梨県が1件、石川県が1件、群馬県が1件となっている。当日における人身被害の発生や緊急銃猟の実施に関する記録は確認されていない。記録された事案の多くは出没または出没の可能性に関する報告であるが、青森県八戸市において時刻および個体の状態が具体的に記録された目撃事案が含まれている。</p>
      <p>主要な目撃事案として、青森県八戸市松館１９−１において15:40に熊の成獣1頭が崖の方向に歩いているのが目撃された事例が挙げられる（※1）。同地区では松館田ノ平においてもクマの出没が記録されており（※2）、局所的に活動が確認されている。重大な人的被害等は報告されていないものの、具体的な個体動線や成獣の活動が明示された事案として注視される。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">記録ID</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市区町村</th>
              <th className="px-3 py-2">地点</th>
              <th className="px-3 py-2">記録内容概要</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">S1</td><td className="px-3 py-2 text-xs">青森県</td><td className="px-3 py-2 text-xs">八戸市</td><td className="px-3 py-2 text-xs">松館田ノ平</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S2</td><td className="px-3 py-2 text-xs">山梨県</td><td className="px-3 py-2 text-xs">身延町</td><td className="px-3 py-2 text-xs">身延</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S3</td><td className="px-3 py-2 text-xs">石川県</td><td className="px-3 py-2 text-xs">七尾市</td><td className="px-3 py-2 text-xs">山崎町ヌ</td><td className="px-3 py-2 text-xs">クマ出没の可能性</td></tr>
            <tr><td className="px-3 py-2 text-xs">S4</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">渋川市</td><td className="px-3 py-2 text-xs">祖母島</td><td className="px-3 py-2 text-xs">クマ出没の可能性</td></tr>
            <tr><td className="px-3 py-2 text-xs">S5</td><td className="px-3 py-2 text-xs">青森県</td><td className="px-3 py-2 text-xs">八戸市</td><td className="px-3 py-2 text-xs">松館１９−１</td><td className="px-3 py-2 text-xs">15:40 成獣1頭が崖方向に歩くのを目撃</td></tr>
          </tbody>
        </table>
      </div>
      <h2>地域別の出没状況と傾向</h2>
      <h3>東北地方（青森県）</h3>
      <p>東北地方では青森県八戸市において計2件の事案が確認された。八戸市松館田ノ平においてクマの出没が記録されたほか（※2）、同じく八戸市松館１９−１において15:40に熊の成獣1頭が崖の方向に歩いている様子が目撃されている（※1）。これら2件は同一市内の松館地区という近接した地域で記録されており、地域内における一連の活動または同一地域空間内での事案発生を示している。成獣が単独で崖方向へ移動する姿が日中の時間帯に確認されている点が特徴的である。</p>
      <h3>関東地方（群馬県）</h3>
      <p>関東地方においては、群馬県渋川市祖母島においてクマ出没の可能性が1件記録された（※3）。確定的な視認や直接的な被害の記録には至っていないものの、地域において出没の可能性がある状況が報告されている。</p>
      <h3>中部地方（山梨県・石川県）</h3>
      <p>中部地方では合計2件の事案が記録されている。山梨県南巨摩郡身延町身延においてクマの出没が1件確認された（※4）。また、石川県能登地方に位置する七尾市山崎町ヌにおいてクマ出没の可能性が1件報告されている（※5）。中部地方の太平洋側内陸部（山梨県）および日本海側（石川県）の双方において、それぞれ出没およびその可能性に関する事案が分散して記録される結果となった。</p>
      <h3>その他の地域（北海道、関西、中国、四国、九州）</h3>
      <p>北海道、関西地方、中国地方、四国地方、九州地方の各地域においては、2027年1月1日に対象となるクマ関連の出没事案や目撃記録は集計されていない。</p>
      <h2>事案特性と記録類型の分析</h2>
      <p>当日に得られた5件の記録をその確度および内容で分類すると、視認情報を含む確実な事案と、出没の可能性を指摘する事案の2種類に大別される。八戸市松館１９−１の記録では、時刻（15:40）、頭数（1頭）、発育段階（成獣）、移動方向（崖の方向へ歩行）という極めて精緻な情報が確認されている（※1）。これに対し、松館田ノ平の事例（※2）および身延町身延の事例（※4）では出没そのものが報告されており、詳細な行動特性の記述は含まれていないものの、現地での出現が捉えられている。</p>
      <p>一方、石川県七尾市山崎町ヌ（※5）および群馬県渋川市祖母島（※3）における事案は「クマ出没の可能性」として整理されており、痕跡の発見や不確定な目撃情報に基づく警戒段階の事案であることが窺える。このように、当日の事案構成は明確な目撃・出没が3件、出没の可能性の報告が2件という分布を示している。</p>
      <h2>リスク評価</h2>
      <p>季節要因の観点から見ると、1月1日という厳冬季においても複数の地域でクマの活動および出没の可能性が確認されている点が重要である。通常は冬眠期に位置づけられる時期であるが、八戸市においては成獣1頭の自立歩行が確認されており（※1）、すべての個体が完全に活動を停止しているわけではない実態が示されている。</p>
      <p>餌資源および行動圏の観点では、青森県八戸市松館１９−１において成獣が崖の方向へ歩行している事案が記録されている（※1）。傾斜地や崖などの地形環境を利用した移動経路の存在が示唆され、周辺環境と連続した移動空間において活動が生じていることが考えられる。</p>
      <p>人口圏接近度の観点においては、青森県八戸市松館地区（松館田ノ平、松館１９−１）（※2・1）、山梨県身延町身延（※4）、石川県七尾市山崎町ヌ（※5）、群馬県渋川市祖母島（※3）と、いずれも特定の地番や小字レベルの空間において事案が記録されている。人身被害自体は発生していないものの、人間の活動空間と近接する地域での出没および出没の可能性が複数県にまたがって確認されていることから、冬季であっても生活圏周辺や斜面地周辺における警戒と継続的な動態監視が求められる。</p>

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
          <dd>2027年1月1日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2027-01-02</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2027-01-02</dd>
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
