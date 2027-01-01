// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月31日 / mode: daily-report / 生成日: 2027-01-01
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-31-daily-report";
const TITLE = "2026年12月31日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月31日における国内のクマ関連事象は総件数3件が記録され、静岡県で2件、山梨県で1件が確認された。全件が中部地方に集中しており、人身被害や緊急銃猟に関する記録は含まれていない。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2027-01-01",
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
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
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
      "title": "2026年12月31日 静岡県富士宮市 内房の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQNVJ3aThPNGktUE5rVW1GRzNDR1FMVEFaS2VWcDVMZjgtUmZNS1FhSFBvcnZwVVdIbU5GbmhEbldwcFgxNmN1QUJLREgxLVA0Y2tUMmxFemFac1NucXJQX3MxZDZkY0pPR1I3SDJabG04N211ZFV3WUlOcW1lRC1VaDlCTWcxaVlpVnU2dWUyUTNVYjY3WTE5RDRRb1PSAaIBQVVfeXFMTUtFdXB5VmJkQTRXM3M5WUxVbnNBQ2tyT2xaRWdmSUlvRHRfOTRJT25rOUo2ZGxUTmZhQ1dwOTFhUUoyUkUtZDgzSXV0c0JrcGZNWlgteTFTbC02V3VadXJUQnk0LUpHQy02OWxVX3FjcVZDd0JWUExzNjdVSGNWYms2VGh0ZHpyd1dCTUhmZVItTWhVQ0Z1OURuMHlCcDgtOUpR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月31日 静岡県富士宮市 内房尾崎トンネル付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月31日 山梨県身延町 上之平の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPdmdnOXBHRnE3SE03czlFUXQ0dWViMzdWVVZXRXdFWVptTFdsNllKRGtnQ29Pc0VTMDFqTlNDODNUeEZReHpJZ2xzbEZfdW92RU5Ea1lkcWFhUkdDMGtBMVE2QjAwOERWelF0dnpkR2ZJcUNLUDViSVBQV3VUMktvdDVRQlIyZmZUS3BGSjlzc1llbTYtZTVTVF9kR1_SAaIBQVVfeXFMT0hjbUQ3NTVnYlRIZGQzRTlMaGY2YzJiRUdybG1ZckxoNThRbHdZWFVVbjJBRlNQU3B3bExSN1pDS1U0ZTZ3UUR0cmNFVEFkM3N3cFFFeGMtend0Z0R5WFVKV2YtWDZpRk4yUk1fQ2QydlhpaVJxcHZ2dnJvMUsyMUpEanZoVGxmVjhqTGMzcFBTaXliQk95OWRTdVAyZTdLQ2lB?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"静岡県","count":2},{"pref":"山梨県","count":1}];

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
        <span>対象期間: 2026年12月31日</span>
        <span>·</span>
        <span>公開: 2027-01-01</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={3}
        periodLabel={"2026年12月31日"}
      />

      <h2>概要および主要事案の動向</h2>
      <p>2026年12月31日を対象とする日次集計において、国内で確認されたクマ関連事案の総件数は3件であった。都道府県別の分布をみると、静岡県が2件、山梨県が1件となっており、全事案が中部地方の特定の隣接自治体エリアに集中して記録されている。本日収集された情報の中には、人身被害の発生を示す記録や、市街地中心部への深刻な侵入事案、緊急銃猟の発令に関する記述は確認されていない。</p>
      <p>本日の全事案は、静岡県富士宮市内房エリアおよび山梨県南巨摩郡身延町上之平において記録されている。これらの地点は地理的に近接しており、山間部から丘陵地にかけての境界域における事案発生として整理される。以下に本日の全記録の一覧を示す。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">発生日</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市町村</th>
              <th className="px-3 py-2">詳細位置</th>
              <th className="px-3 py-2">記録概要</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">S1</td><td className="px-3 py-2 text-xs">2026-12-31</td><td className="px-3 py-2 text-xs">静岡県</td><td className="px-3 py-2 text-xs">富士宮市</td><td className="px-3 py-2 text-xs">内房</td><td className="px-3 py-2 text-xs">富士宮市内房でクマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S2</td><td className="px-3 py-2 text-xs">2026-12-31</td><td className="px-3 py-2 text-xs">山梨県</td><td className="px-3 py-2 text-xs">身延町</td><td className="px-3 py-2 text-xs">上之平</td><td className="px-3 py-2 text-xs">身延町上之平でクマ出没</td></tr>
            <tr><td className="px-3 py-2 text-xs">S3</td><td className="px-3 py-2 text-xs">2026-12-31</td><td className="px-3 py-2 text-xs">静岡県</td><td className="px-3 py-2 text-xs">富士宮市</td><td className="px-3 py-2 text-xs">内房尾崎トンネル付近</td><td className="px-3 py-2 text-xs">事案記録（詳細記述なし）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>地域別の出没状況と詳細分析</h2>
      <h3>中部地方</h3>
      <p>中部地方においては、静岡県富士宮市で2件、山梨県身延町で1件の計3件の事案が確認された。静岡県富士宮市においては、内房地区においてクマの出没が報じられている（※1）。さらに同じく内房エリアの尾崎トンネル付近においても出案が記録されている（※2）。これら2件は同一の大字（内房）および近接した交通インフラ周辺において同日中に確認されており、極めて近接した空間的スケールにおける事象である。山梨県身延町においては、上之平地区においてクマの出没が報じられている（※3）。富士宮市内房と身延町上之平は県境を挟んで隣接する地域ブロック内に位置しており、本日の出没情報は山梨・静岡県境を跨ぐ局所的な帯状エリアに集中していることが分かる。</p>
      <h3>北海道・東北・関東・関西・中国・四国・九州地方</h3>
      <p>北海道、東北地方（青森県、岩手県、秋田県、宮城県、山形県、福島県）、関東地方（茨城県、栃木県、群馬県、埼玉県、千葉県、東京都、神奈川県）、関西地方（滋賀県、京都府、大阪府、兵庫県、奈良県、和歌山県）、中国地方（鳥取県、島根県、岡山県、広島県、山口県）、四国地方（徳島県、香川県、愛媛県、高知県）、九州地方（福岡県、佐賀県、長崎県、熊本県、大分県、宮崎県、鹿児島県、沖縄県）においては、本日対象期間内における出没・人身被害・捕獲等の事象の報告は0件であった。本日における記録上の出没活動は、完全に中部地方の特定地域のみに限局されていた。</p>
      <h2>空間分布と事案特性の検討</h2>
      <p>本日記録された3件の事案について、その位置的関係および記録内容を詳細に検討する。静岡県富士宮市において確認された事案は、内房地区を対象地点とするもの（※1）と、内房尾崎トンネル付近を対象地点とするもの（※2）の2件である。これら2つの記録は同一の地区内における出没情報であり、局所的な生活道路やトンネル設備周辺という人間活動のインフラ付近において事案が捉えられている点に留意を要する。</p>
      <p>また、山梨県南巨摩郡身延町上之平で確認された事案（※3）についても、富士川流域に位置する山間・丘陵エリアであり、静岡県側の富士宮市内房地区との間には山林部を介した地理的連続性が存在する。本日記録された出没情報は、すべて山梨県と静岡県の県境地域に近接する共通のランドスケープ内において発生した事象として位置づけられる。</p>
      <h2>リスク評価</h2>
      <h3>季節要因と活動性評価</h3>
      <p>記録対象日である12月31日は厳冬期にあたり、一般的な年間サイクルにおいては活動個体数が大幅に減少する傾向がみられる時期である。しかしながら、本日のデータが示す通り、静岡県富士宮市および山梨県身延町においてはクマの活動が明認されている（※1・3・2）。本データからは積雪量や個体ごとの休眠状態を示す直接の観測値は得られていないものの、12月下旬の末日においても依然として山林および道路境界周辺で活動を継続している個体が存在することを示している。</p>
      <h3>餌資源状況に関する考察</h3>
      <p>本報告に含まれるデータには、堅果類（ドングリ等）の結実状況や農作物への食害痕跡といった餌資源に関する直接的な観測値は記載されていない。したがって、食物欠乏による出没拡大といった特定の要因を断定することはできないが、本日確認された記録が道路・トンネル周辺などの生活基盤近傍に及んでいることから、個体の移動ルート上にこれらの地域が含まれている状況が客観的に確認される。</p>
      <h3>人口圏接近度と今後の警戒事項</h3>
      <p>本日の出没地である身延町上之平および富士宮市内房、特に内房尾崎トンネル付近は、住民の日常生活動線や車両交通が存在する生活空間である（※1・3・2）。人身被害の直接の報告は確認されていないものの、交通インフラや集落地周辺での遭遇リスクはゼロではない。当該エリアにおける移動や作業にあたっては、厳冬期であっても活動個体が存在することを踏まえた客観的な安全配慮が求められる。</p>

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
          <dd>2026年12月31日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2027-01-01</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2027-01-01</dd>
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
