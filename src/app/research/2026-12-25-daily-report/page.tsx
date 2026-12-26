// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月25日 / mode: daily-report / 生成日: 2026-12-26
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-25-daily-report";
const TITLE = "2026年12月25日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月25日に記録された国内のクマ関連事案は計8件であった。神奈川県松田町における県道を含む複数地点での事案や、山口県宇部市における複数頭の目撃など、東北地方、関東地方、中国地方の各地点で出没および目撃が確認されており、地域的な特性が見られる。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-26",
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
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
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
      "title": "2026年12月25日 山口県宇部市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE0tR2ZhWkt4REhoMnBjbjA2NGFjYzVrYVFuSExiRC1kMWFKUGpNaGo0TW9XNTFUOXY3dUJZREdiLW11cXh4T2twSmsxZjV6SkYxMHEwLXlEVHFaVktlclBHck1JNmNneEFNVXBUam5TZlp5YUdrc0FwaS00d1R4WW8?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 神奈川県松田町 寄の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxPNEpHTTdmaFhpSUtuTldHY01zbXB1Ty1KVE5JYUZ4TkZSYkxiN2FUenA1ZzJhWW9vTXhMYWcyUW1ZV1AwZXhiWXBiRGxXejM1RjlNMTl3VHNWSGRLYVhickVvOU5kbzJmVGtEVFprT1ZVTHV2V0g0VHlucmhTRFhpY1UxZDBZUnZRNFM4UGthRF85Szdyd2xGT3VkWldGVVZBR091VmlCYlVzR0hHQjhzZ2lEcXFVMFdIb0VjRk9udmNUelF6SzhvN0V6UFBPY3NtaXlEaFlnMVhIRUQzMUpnNTRtNWVhV0pHTlNNTTdza1lPd9IBogFBVV95cUxPeVZnYjA2SDRqYlZ2aHBEYzVpNlp2X1MyaW5QVFUxek8xV000UHFwaXh3cHFQNHhLSTBMZUd3T1FDTnlaWUZuaUR2RHBNRE5FVXRCelhBNXplYnVncG9QN2QtTi1OQkVrcDhLaXBtb3NNcEtCcGtzcGdFbnpwQVdCOUwyTVhmNVAyM0ktc1dSZWVTR2hzbjJVYnVTVmFpcFh3Snc?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 神奈川県松田町 織戸組付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月25日 神奈川県松田町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBaUkRJVWFMaHVyejdCZ3FoVFhySzNmMXRBMF9NNzhRVHRyeDBhTVVSZVZqeGNDMHZYZFRuakJTa3NfQjdTTHNQaW1XS3JoQWdjbFhtNE5ERy1oZw?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 秋田県大仙市 協和稲沢台林の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPWVlZSC1nU0dXU0VzOHF4eE1MZEQycE9Eb2gxbzQ3XzdrQ3ZGaU9pZ0w2QTFINzdCYkdzTENaQms2UGYtWmMyeHhUNWRKTkVJRzBGVXVxWkhwRjkydEJPSDA2RGRSa3diVGpfbXJIakxHR05qWFBlUVhPUWZJZ2dLSWJLSlB1UDRlZ3laSDFGRUxVZXk5UVM3ZEpJYUvSAaIBQVVfeXFMT29qOGFmbjM4WFpvTmFTMjJVbThXZjRRb2hqUnp3eV83NVE0Z09uaGMyVHhvdWgwY3lBQXpGZWZIQ1A0bkszd2l4UW9zS3djVUYwRkxsZi1pZ1ViMW8xQWFtYzJIa1RUaFRiZnNQM0tSTVZlc05YR2YyOEJSRU9rUlE4bHV5cXA2VTFJTVczTm1UWDBjOXdqMklSTk1sNXZWc0tn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 秋田県三種町 鹿渡の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPZ25PaFR4Um8zUzYybnZ4YmxROUtYSEhhRk5kZFpuZ3FnWklLZHRfVzNmN2ZWZXlGX21MMHNaR3VKdC1SWVRXYldJaGRjLUZ4OWJjUFV6cmtBQzVnbU80UXhGY0stckhIOFdtUW5pWmFGU0hZanBtd3k2MGN5SnRPdUwtaGlFSHBVamxhTTRsUnpFVk1NVUpSV0xSTjjSAaIBQVVfeXFMUFJ5N0NrV3RjSGladXN3RnVyZEtYcWtYN2FuMmlQM3JxSW15WEIxX0N3X0JwSFhCZjRnYnFQSFJLNDV2MFRVRzNxV2VhWXhxMG92cHJPaE5XOTJ5OFdaZ2NfdzItOFdhZnJSRDJ1X3lTWVFxaEh6ejgyS0ZSLVFCakd0VHZLVVJBM013SUd1SC1sWk5keUYzYk94enFRZ1RJd0h3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 宮城県栗原市 築館木戸の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPVWdWQnFnb1lLdzlXeFRFTWxON2sxRFIwX19HNjVOQmhoWG5yWE4yY1lrd0szdWx0dE1jR2JWc2xYNl9LZnF4UXh3a3YxTlM2TjBJUjhpR3NDWE5LcDJTZHF6Tndzek5CVjJqUXE0TXRlQmRfSmJvOWd6NHBrLTJOVnhOVjRfVC14RURxYXJ6emVBNU9HUFhydk40Mm3SAaIBQVVfeXFMT0JKZ0R6UzJ4ckF1SUZETmlDc0E2Z0dnQnR4Nk5rMW1Kek9MNWJ5Mnk1RXNBd194dzZPMTZzcVZ3MDJxNm4tekVVQWM0NDBvMWN2eEhaT1U1M3FLQmpuRzZWa2k3MTNUMlVTdDdHaXlUd3JiNHdqalM2WGNJeWxmb1pOdmFvTlYwZ3MyYk1CSUNwb2VjV3lqZmxfRWRZdzVyQVF3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月25日 栃木県足利市 鵤木町の出没情報",
      "url": ""
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"神奈川県","count":3},{"pref":"秋田県","count":2},{"pref":"栃木県","count":1},{"pref":"山口県","count":1},{"pref":"宮城県","count":1}];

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
        <span>対象期間: 2026年12月25日</span>
        <span>·</span>
        <span>公開: 2026-12-26</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={8}
        periodLabel={"2026年12月25日"}
      />

      <h2>概要と主要事案</h2>
      <p>本報告の対象期間である2026年12月25日に記録されたクマ関連事案は、重複を束ねた集計において総件数8件であった。都道府県別の内訳は、神奈川県が3件で最も多く、次いで秋田県が2件、栃木県が1件、山口県が1件、宮城県が1件となっている。対象日においては、特定の自治体への事案の集中や、複数頭が同時に確認される事例が記録された。</p>
      <p>主要な事案として、山口県宇部市においてクマ4頭から6頭の目撃が報じられた事例が挙げられる（※1）。単独行動の個体だけでなく、まとまった頭数が同時に目撃された事例として記録されている。なお、本記録は発生日が不明であり、同日に報道されたものである（※1）。また、関東地方においては神奈川県松田町において同日中に3件の事案が確認された。松田町寄におけるクマ出没（※2）、同町織戸組付近の県道710号における目撃（※3）、さらに発生日は不明ながら同町内でクマのような動物の目撃通報があったと報じられた事例（※4）が記録されている。インフラ路線である県道周辺への接近を含む複数の事案が同一町内で発生している点が特徴的である。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">記録ID</th>
              <th className="px-3 py-2">日付区分</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市区町村・地点</th>
              <th className="px-3 py-2">事案内容</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">S1</td><td className="px-3 py-2 text-xs">報道日（発生日不明）</td><td className="px-3 py-2 text-xs">神奈川県</td><td className="px-3 py-2 text-xs">松田町</td><td className="px-3 py-2 text-xs">クマのような動物の目撃通報</td></tr>
            <tr><td className="px-3 py-2 text-xs">S2</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">神奈川県</td><td className="px-3 py-2 text-xs">松田町寄</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S3</td><td className="px-3 py-2 text-xs">報道日（発生日不明）</td><td className="px-3 py-2 text-xs">山口県</td><td className="px-3 py-2 text-xs">宇部市</td><td className="px-3 py-2 text-xs">クマ4から6頭の目撃</td></tr>
            <tr><td className="px-3 py-2 text-xs">S4</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">秋田県</td><td className="px-3 py-2 text-xs">大仙市協和稲沢台林</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S5</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">秋田県</td><td className="px-3 py-2 text-xs">三種町鹿渡</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S6</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">栗原市築館木戸</td><td className="px-3 py-2 text-xs">クマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S7</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">栃木県</td><td className="px-3 py-2 text-xs">足利市鵤木町</td><td className="px-3 py-2 text-xs">クマと思われる目撃</td></tr>
            <tr><td className="px-3 py-2 text-xs">S8</td><td className="px-3 py-2 text-xs">発生日</td><td className="px-3 py-2 text-xs">神奈川県</td><td className="px-3 py-2 text-xs">松田町織戸組付近</td><td className="px-3 py-2 text-xs">県道710号で目撃</td></tr>
          </tbody>
        </table>
      </div>
      <h2>地域別の出没状況と傾向</h2>
      <h3>東北地方</h3>
      <p>東北地方では計3件の出没が記録された。内訳は秋田県が2件、宮城県が1件である。秋田県内では、内陸部に位置する大仙市協和稲沢台林においてクマの出没が記録された（※5）。また、沿岸寄りに位置する山本郡三種町鹿渡においてもクマの出没が確認されている（※6）。宮城県においては、北部に位置する栗原市築館木戸においてクマ出没が記録された（※7）。東北地方におけるこれら3件の記録はいずれも2026年12月25日当日に出没が確認されたものであり、冬期においても複数地域で活動個体が存在することが示されている。</p>
      <h3>関東地方</h3>
      <p>関東地方では計4件の事案が記録され、本日の全報告件数の半数を占めた。都道府県別では神奈川県が3件、栃木県が1件である。神奈川県の記録はすべて足柄上郡松田町に関連するものである。松田町寄での出没（※2）に加え、松田町の織戸組付近では県道710号において目撃事案が発生した（※3）。さらに、発生日は不明であるものの松田町内でクマのような動物の目撃通報があった旨が同日に報じられている（※4）。同一自治体内および交通動線近傍において相次いで確認された点に留意が必要である。また、栃木県においては足利市鵤木町においてクマと思われる目撃が記録された（※8）。</p>
      <h3>中国地方</h3>
      <p>中国地方では山口県において1件の事案が記録された。宇部市においてクマ4頭から6頭の目撃が報じられた事例である（※1）。本記録は発生日が不明であり同日に報道されたものであるが、一度に4頭から6頭という規模の頭数が確認された記録は、本日の全データの中で特異な事例となっている（※1）。</p>
      <h2>リスク評価</h2>
      <h3>季節要因と活動動態</h3>
      <p>12月下旬という厳冬期において、東北地方の秋田県大仙市（※5）、秋田県三種町（※6）、宮城県栗原市（※7）のように降雪や気温低下が進む地域でも当日の出没が確認された。冬期であってもすべての個体が完全な活動停止状態にあるわけではなく、野外での出没が発生し得る状況がデータから示されている。</p>
      <h3>餌資源と複数頭確認の示唆</h3>
      <p>山口県宇部市で報じられたクマ4頭から6頭の目撃（※1）は、冬期における個体のまとまりを示している。通常、成獣が単独で行動することが多い野生動物において、複数頭が同一空間で確認される状況は、特定の餌場や休息地などを共有している可能性を含め、局所的な密度上昇の観点から注意を要する事象である。</p>
      <h3>人口圏接近度と総括</h3>
      <p>人間活動圏への近接性という観点では、神奈川県松田町の織戸組付近における県道710号での目撃（※3）が挙げられる。幹線交通路への出没は、車両との遭遇事故や人との突発的な接触の危険性を内包する。加えて松田町内では寄での出没（※2）やクマのような動物の目撃通報（※4）も並行して記録されており、居住地域や道路インフラ周辺における空間的な重複が顕著である。栃木県足利市鵤木町（※8）や東北各所の事例を含め、季節の進展にかかわらず生活圏周辺での動向把握が重要となる。</p>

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
          <dd>2026年12月25日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-26</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-26</dd>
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
