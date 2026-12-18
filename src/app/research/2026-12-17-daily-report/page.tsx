// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月17日 / mode: daily-report / 生成日: 2026-12-18
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-17-daily-report";
const TITLE = "2026年12月17日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月17日に集約された15件の事案に基づき、各地のクマ出没および捕獲動向を分析した。人身被害の報告はないものの、群馬県や奈良県での捕獲事案や、公園および幹線道路周辺での目撃情報が確認されている。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-18",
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
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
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
      "title": "2026年12月17日 群馬県桐生市 川内町5丁目の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE45aTVTY20zZmVjSjQ1RGtmM2FWT0pKYkVWeEFKVDFjNm5JN0wwME5uZGUzLU1EUXo5S2JDTU1OVnZkUUZKUERBVE5VcnI1c1REczdwc3pBWVVTbzduZ2c?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 奈良県五條市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5oYzU2ZU0zWHd6cmo2UUdlSlVtaXZYOTdwNWFEREV1Z0NsM0ExSk5SdzRvdklab0xpRDVlRHp2VDR5WXM5aDMwdzlBUHVPR09HeHA3aTNQMGhhVHROTkU3WGVDVzZMQnJael9fXzRqbnAxTDU4eklETUoxM2dzVTA?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 岩手県盛岡市 東松園の出没情報",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxOenhXWVZHNWExSGlDN1M0eTV2T3pYYWNBZllRUDBGejNOVkJpUHdwcnlUQmhrMHY1SEZiRUNBcnd6elIwTjJGUWhOVEY5ZWthOGc4S0tPdnNoUGkzWW9vSUp6RDB3eS05STFBamdOOWo5aVQ3dkFUMnlpUk9RQTY0eG5XWGUyMUk?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 北海道湧別町 北兵村一区の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxONWM1cHN5T3ljQmQ2RDMzX1lXWndIaE81X3REcDdtRzYtSXVpOERWajJ0ckVsUjBxdWFvQ2E3c1JrdVB2bFVXRnl4X3RKdlduOTl5dnRObVVwSmV5WjBBWS1RUlRYMjFYV1V4WkJ3YnJBTVlkNkFxUjB2dVJqM2poalctYnZienlYR25KemJPZGRmeUhZUTNQUTkyQjHSAaIBQVVfeXFMUExldlJKOW9yaS03RmlTTS1VTktmbERITy1GYTVqdG1zWmt0X1RaU3N0N1VfQWYyRW93TzJ5Ty13cEtyOTFhZ2ZPRzVFZnV1OUdJSW5XaElnN3QzX2ZRaXhqWm81eklHVlpGMGNmT1VPaGEzZDI1WV9jd3RNRVJybmgtY3JzTUc5eWZxYTBfWnJXVFFWZU9na2RsZmtteDFISjBn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 福島県いわき市 平中神谷の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNcE1vbUdlWWhrMXJNNmZBMy1lNnBmTUhUTWc1R1RwOGNXRkxBay04dDBQRFlvRTFHenNVdkwxc2NhT3pCWC1GS1VKQXFDTV8wMTRqa3ZKbHZkRTZob195UGVhVzNGNjViSUZZUnZBRlhTQ2N1aFpGOExrMDEtMy1lNGxqVU1jNjlmR0RLOE52eVlfQkZvYldwSHJDVkzSAaIBQVVfeXFMT0l4TlVTYTdsR09pSFJ0eU5lN21nUWFxRjBDZ1p0VlRVQVJXdUxjX2FsdHdsMFZLUk1DWjc0SU1aa0NZRjRhYzJuRWFneUdxM0FuUW9WaGJNa19IaDZFQnZtUGNSNlFYc0tKcUp3NGFwcUQ3TEhxVnNYNVlHOTI4RmtFWndXOXFQZWl3MmZYdHdCZnh6YkltTHR0Q0tYeDRLQ0tR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 青森県今別町 大川平村元の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxObnhIMi1tbTdIZ1daQ0RmWmJPLXc4N1NLSlVqTlU0NUljbWEzWlFJaHd6bk9wUmQzYkI0dTBNSXhraTdKNmI5S2ZkS3lZRlNVLU1ZRGl3TUxybDZLbEJ2WjNKZTllek5CT3E3VG9vcnF0RUo2dVYwOHNzQWZxRGZPd2F3WXhRTU5ITjlGbEE4a3dXekpnSzlmSFJoTFrSAaIBQVVfeXFMTWpYQ1VzTS1Va1NLNVhzQkNpcDBmTnV2MklUOEtrTWhONlZGTVlQcENWS0Z5bUFMU2E0allmVVU4MFFhOTZPSkFlOFpEeGk5UTU1ZHBNRnRmTXFod0o5Mk5mc3RjeUdYdmtwQTZ1ckszQThpWTJuN29xY3FuX01nNDJFeFlndEZyYmJIaG9WdXcyeFVVT3dQUThrOTRXUmlOMWtn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 青森県今別町 東津軽郡今別町大川平２８−１３の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月17日 群馬県渋川市 北橘町真壁の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNdk9sOWVUWTBWYXpZZG5KR0t5VjBYR1ZTZURVWVVBYXZaeGpOOENxQ0JzS0l0ZUJfRExodHNDYlpDZ0lfN0Ntc2gxdEwtRWJkNmlSX3FBYzZ1aU1pcDJ4YmQzVmNfUDBFc094ekR0b3FTaWluUllkaDZZTGNrM2RvbkZiamNIWGRFOUY0YnFKOVY3d3JOamg4aTZMVTTSAaIBQVVfeXFMUFV1STJjOHNabGp6QTltTWRFSXZYMWNUdFRnQkZlRFU5dW56SThQSWJzd0kycWlQVDcza0dqZ3I1b1Jiei1nek40TElsbFJxeXpUVjNiR0txeGlnQWp0Y0hjUXNNUE1uZmw2WVpTU2E5SFBwSDVHYTNqN3BxSFVhQmVQMFZEOFFxQzBoWG82LWNWNVBRTEw5TXRUNWdXVWwtdU5n?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 埼玉県毛呂山町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5RWFFNTVE0M2FYb2lCZ2ZHZ0dBaXZVTVBfS0dqTUNvVEFPcnh5MFAyNkdPUHppZHpKUjhUeXhHR0hhX2N6OGwxR0pYWmtvZ3JvWXkyLUQtbWhjdkVKcFZHMDFiTmhOUDB5cWNYOFBGX3U1bUlKcGR6ZUM1cDUxaWs?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 埼玉県毛呂山町 滝ノ入の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQSDZhYVNCQkxfNmloX3dhNldWU0NtR1E3OXJMMGtmLWtvSjIzVmlnUy1KMGhCb214c3RlUmExOVlzLXRHUmE0Rjdlb294UzZRMjFUX3Z0Y1ZmUThzYTNDWUlscGlqTWliY1hBR0d4SFhxZHp3U01kYkZxOXhYWXRab0k0ZWhDRnAzSTZHUDlxZ3RKenlfVndEYTlPYlnSAaIBQVVfeXFMTWV1M29wRlEwSWF2T2JwMVpURkdXemxacFQxZlhNRlBNNVY2WVBJTk43c0hPdGhWbUpfR0U1M3FXWldub3RYTFZkQnBLRW85QlVpZDJDUGxjYkQ1VG5oQUZITVlzOGN1aXJTMFFJY1B4bGFJbnphZ2xaU2Zrd2U1eHB0ZHVVNE1jSHJUN2Nxc21NSnV0SWx4cFh6Nm16Y1dQNmhB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 東京都日の出町 大久野の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNLTRJcnUwM1JfYlpvOVItQzlVLWpHb2pMMlNFSW5mUjhEcDlFNzRVanl5dVJNbC1ZRld5VHp1RUxkUmxKdFhWeVF5NG9lUXFHMlJFRVRCSmJheXIza3RxdUtwbkJaX0p6UDdyanAtZ0llVHg3Q1p2RzdDV3NIdlBIY0VZVnIweVNGa3NEMmNHSGxwVER5ajRyd3RjWTfSAaIBQVVfeXFMTW5zQXNrdkxSMzUtUjVPUGNiYUtsVllzMWdhQ1JIY1llQk16Q0pZNzN3WGdXXzN4SGtGSGpYX1REVmtPWUgyVkNFWEdUR0lCWk1sbkM4dnNxeUZTWm84NVpsZ3EtTnZxX1lJUHZ2aEo1dzJuMDdTd2hkYnF3ZGVLUUhldm1YaUVsOTlQdjNqMjVLb3BvXzN4WkhJYnhmQXZoOVFn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 長野県飯綱町 黒川の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQZWZvNjhaTVlEQ200SzBuSzBWMy1ETjhFZ2Q1Rmdkb0RCeGt0M29aWHpnWFFUZE4yNHd5cEZNT1ZWLUZQQXhwVXJsemZBSlJYYVI0ZlpUSWYzSkNla0xIdFIxaV90NWtWdVZzUmZ0SEJjYmU2czRuRVRGajNHUUdWUDViU2k4by03UW54V1pnZEFDVGg0Z1RjbHhZQ23SAaIBQVVfeXFMUGtpemxaNHJIWGtwWHptb1F5cFoxQk9IUngtcDFVVnQzTUxnRExVQTQ1YnN0aUxWOVdDejg4Z1J5dEdpNWJzNlZsR2NlcnE4ZzdGRlBpX3ltblFfQXdaM1l2UklFSmFkV0w5RXFLcmh3ZURMbWpKY1FaZ1JvNklLTGkyeGR3VEU4N0tVU095TUpkMWV1bXZETG02YW9wOG9nVEdR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 滋賀県米原市 醒井の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQNkJMc2x6Wno3Ym9tTHpyX0Y1M0RNdXdtQ2pCXzFPTGE0Q1FWNXcwejhHVVNXZkl6QmFSbnlPV3M5bzIyM2pwLS1EQmlaWkN5Zk9BWlVtWWhGSlktcFJ6NXhnVXl2Q1lXTXNfRVN3YjlYb0Y5TW05Qy1saVVLUWo1VVlITEJvR29jNmpNSGdURVhBekptRWp3RkJ4TkzSAaIBQVVfeXFMTm5DN2F3Y3doS3JnUThlVHRKSXdEeU9EUmliNDFNQ1Q5R0FVcmpLWkxTSThHalFHQjYxTVdMMkhNMkFFejdIanNicG12R21GOEx1dTVqcVBKUzlVWUp4OGxiRkF3R3ZfSUljV3RQYnEyWUozRXpEaXMydVJyb3dVV01BVENkdVp4Nm53X05felNjY25GOURPTmhsZVUzRzhPMU5B?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 島根県江津市 松川町太田の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPQWtDOV9oWE1GTWw5YXpmWmpadFRXUFFweXJUYUxpc0hkSVFKWkV6SGdCV1VUUEQ4V3JfdUVTYTliZXFKLVBrNlZrTVhMUW5GSjJid3UwbHVlWjhSMFgzN2pRNExPN2VlTjVXZ0RXeXB6WFIzcjhxbGZYVldGTVdjUkxJNW5Rdi1vb0VieWFZakNfcDU4WDhDZEVwODLSAaIBQVVfeXFMTk9XcEcybDFXSnpPZVpRb250QlRzTnF0anFKeG5JRTdlVlZtWmZUa0tJU2hMZUhUMW1BWXNESjFuWXd3MkU4a3J5cXNCM2lya3JJQWQ4eTRDeUNQS1BuNWVqRU16a0RjYW5HVy1ZbUxxelVmNlBNMDR3ZVF2cm9JNFE0aXJJRDJtOHEwOEhnbklMYkwtNEIzV1luT2hpQ2VmSTdB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月17日 島根県江津市 江津市松川町の国道261号の出没情報",
      "url": ""
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"島根県","count":2},{"pref":"青森県","count":2},{"pref":"群馬県","count":2},{"pref":"埼玉県","count":2},{"pref":"福島県","count":1},{"pref":"岩手県","count":1},{"pref":"奈良県","count":1},{"pref":"東京都","count":1},{"pref":"長野県","count":1},{"pref":"滋賀県","count":1},{"pref":"北海道","count":1}];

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
        <span>対象期間: 2026年12月17日</span>
        <span>·</span>
        <span>公開: 2026-12-18</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={15}
        periodLabel={"2026年12月17日"}
      />

      <h2>概要と主要事案の動向</h2>
      <p>2026年12月17日の集計における総件数は15件であった。都道府県別の内訳は、上位都道府県として島根県2件、青森県2件、群馬県2件、埼玉県2件、福島県1件、岩手県1件、奈良県1件、東京都1件、長野県1件、滋賀県1件となっている。本日の記録において人身被害は報告されていない。</p>
      <p>捕獲および生活圏での主要な事案としては、群馬県桐生市川内町5丁目の旧河北小において熊が捕獲されたと報じられた事案（※1）や、奈良県五條市におけるツキノワグマの捕獲報道（※2）が挙げられる。また、岩手県盛岡市東松園では、公園において体長約1メートルのクマのような動物が目撃されたと報じられており、住民生活圏に隣接する空間への接近が認められる（※3）。</p>
      <h2>地域別の出没状況分析</h2>
      <h3>北海道地方</h3>
      <p>北海道地方では1件の記録が確認された。湧別町北兵村一区においてクマの出没痕跡が記録されている（※4）。市街地や集落周辺における痕跡の確認は、個体が地域一帯を行動圏としていることを示唆しており、継続的な監視が求められる。</p>
      <h3>東北地方</h3>
      <p>東北地方では計4件の事案が確認された。岩手県盛岡市東松園では、公園において体長約1メートルのクマのような動物が目撃されたと報じられた（※3）。福島県いわき市平中神谷東作ではクマ出没の可能性が記録されている（※5）。</p>
      <p>青森県今別町大川平ではクマの出没が確認されており、同地区において14時30分に車を走行中に熊が目撃された事案が報告されている（※6・7）。交通路上での目撃は車両との接触事故等の危険を伴うため注意が必要である。</p>
      <h3>関東地方</h3>
      <p>関東地方では計5件の事案が記録されている。群馬県桐生市川内町5丁目の旧河北小では熊が捕獲されたと報じられたほか（※1）、渋川市北橘町真壁においてクマ出没の可能性が記録された（※8）。</p>
      <p>埼玉県毛呂山町では、体長約1メートルのクマ目撃情報に伴い県警が注意喚起を行ったと報じられたほか、同町滝ノ入においてクマ出没の可能性が記録されている（※9・10）。東京都日の出町大久野においてもクマ出没の可能性が記録されており、首都圏近郊の山間部や丘陵地周辺においても活動の兆候が確認されている（※11）。</p>
      <h3>中部地方</h3>
      <p>中部地方では1件の記録が確認された。長野県飯綱町黒川においてクマの出没が記録されている（※12）。山間集落周辺における出没事案として位置づけられる。</p>
      <h3>関西地方</h3>
      <p>関西地方では2件の事案が確認された。奈良県五條市においてツキノワグマの捕獲が報じられた（※2）。また、滋賀県米原市醒井においてクマ出没の可能性が記録されている（※13）。</p>
      <h3>中国地方</h3>
      <p>中国地方では島根県で2件の記録が確認された。江津市松川町太田周辺でのクマ出没が記録されたほか、同町内の国道261号において午前10時半ごろに成獣1頭の目撃が報告されている（※14・15）。幹線道路への進入事例であり、通行者や住民への警戒が求められる事態である。</p>
      <h3>四国・九州地方</h3>
      <p>四国地方および九州地方において、対象期間中の出没記録は存在しない。</p>
      <h2>当日の事案一覧</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">地域</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市町村・地点</th>
              <th className="px-3 py-2">事象内容</th>
              <th className="px-3 py-2">記録ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">湧別町 北兵村一区</td><td className="px-3 py-2 text-xs">出没痕跡</td><td className="px-3 py-2 text-xs">（※4）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">盛岡市 東松園</td><td className="px-3 py-2 text-xs">公園での目撃（報道）</td><td className="px-3 py-2 text-xs">（※3）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">青森県</td><td className="px-3 py-2 text-xs">今別町 大川平</td><td className="px-3 py-2 text-xs">走行中等の目撃・出没</td><td className="px-3 py-2 text-xs">（※6・7）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">福島県</td><td className="px-3 py-2 text-xs">いわき市 平中神谷東作</td><td className="px-3 py-2 text-xs">出没の可能性</td><td className="px-3 py-2 text-xs">（※5）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">桐生市 川内町5丁目</td><td className="px-3 py-2 text-xs">旧河北小で捕獲（報道）</td><td className="px-3 py-2 text-xs">（※1）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">渋川市 北橘町真壁</td><td className="px-3 py-2 text-xs">出没の可能性</td><td className="px-3 py-2 text-xs">（※8）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">埼玉県</td><td className="px-3 py-2 text-xs">毛呂山町（滝ノ入含む）</td><td className="px-3 py-2 text-xs">目撃（報道）・出没の可能性</td><td className="px-3 py-2 text-xs">（※9・10）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">東京都</td><td className="px-3 py-2 text-xs">日の出町 大久野</td><td className="px-3 py-2 text-xs">出没の可能性</td><td className="px-3 py-2 text-xs">（※11）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中部</td><td className="px-3 py-2 text-xs">長野県</td><td className="px-3 py-2 text-xs">飯綱町 黒川</td><td className="px-3 py-2 text-xs">出没</td><td className="px-3 py-2 text-xs">（※12）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">奈良県</td><td className="px-3 py-2 text-xs">五條市</td><td className="px-3 py-2 text-xs">捕獲（報道）</td><td className="px-3 py-2 text-xs">（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">滋賀県</td><td className="px-3 py-2 text-xs">米原市 醒井</td><td className="px-3 py-2 text-xs">出没の可能性</td><td className="px-3 py-2 text-xs">（※13）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中国</td><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">江津市 松川町</td><td className="px-3 py-2 text-xs">国道261号等での出没・成獣目撃</td><td className="px-3 py-2 text-xs">（※14・15）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <p>本日のデータ全体から見るリスク特性として、12月中旬という季節段階においても依然として各地で成獣の移動や生活圏への接近が継続している点が挙げられる。群馬県桐生市や奈良県五條市での捕獲事例（※1・2）に見られるように、行政や地域による管理体制が稼働している一方で、岩手県盛岡市の公園（※3）や島根県江津市の国道261号（※15）、青森県今別町の車道上（※7）のように、人や車両が日常的に利用するインフラおよび公共空間への出没が複数確認されている。</p>
      <p>餌資源の探索行動や移動経路の重複に伴い、山林境界部のみならず集落や施設近傍への接近度が高い状態が維持されている。人身被害の発生には至っていないものの、見通しの悪い道路沿いや公園周辺など、住民と偶発的に遭遇するリスクは残存しており、痕跡確認地域や目撃地点周辺での監視および注意喚起の継続が必要である。</p>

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
          <dd>2026年12月17日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-18</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-18</dd>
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
