// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月3日 / mode: daily-report / 生成日: 2026-12-04
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-03-daily-report";
const TITLE = "2026年12月3日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月3日における全国のクマ出没は計19件確認された。南海高野線での列車衝突や小学校敷地での目撃、イノシシ用くくりわなへの錯誤捕獲など生活基盤や交通インフラに関わる事案が発生しており、岩手県をはじめ各地域で市街地や公園周辺への接近が記録されている。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-04",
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
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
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
      "title": "2026年12月3日 和歌山県高野町 高野下駅付近の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE1wOGNsVXVpQW5GMklPenJBMjNOTmY0REQtNTNWQmluTWwtWjRWYWxJYU40TTZBS29XS3dpa2xLREg4V0FBcTVLZ3FTaTN4SXZEU2tadFhGYXNIQkdTZ2tvRDJWRzQ5RGRjVVlvdzVhV2s1VVpNQV9fcUxWNkFNSDA?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 広島県廿日市市 津田の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBwSlRia21mTGlLeDk2Z2lMZDJiUFNtRkVZV3ozc2ViUVJ0MWVRZFJKbEN1Vi1BMld1VkpyaExuSFdnRjJDeVpoR0lFSG5LNVJmN3QzRHBCc0YxZw?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 岩手県盛岡市 松園一丁目の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 岩手県盛岡市 公園の出没情報",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxOR1ZweDRoWG5fWXlwcGMwSGMtcGJraUVFSDdWdTdwbERLMmpvR1dyY05rTUZMOXJENi1zNW9hNWsyQl8xS3NrcW1xMGpWb1oxZVR6YTFMR3ByNzZoNE5iV09TcHM5YUJnajQ4MGxUTjd4Y2VIeHc4OEk4bXllM2FTczN3S3VsRDQ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 岩手県盛岡市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTFB0NXZBdy1BQnN1d29CYmhoZXpEVkV1ekJsdjVZellCX0t5cWJWNDRGaGNGUUdLRHBpam92bmM0ZjJqb21JSEktRVl3QUJfNmpDQjFZSGR0WHJTUTMtLXdrVVd0M0dnQWc3b25WSHZQS1gwcUFWTFU5TTV5UXJTU0k?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 山口県山口市 阿東蔵目喜の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 岩手県北上市 飯豊10地割の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQdGktVzk5eEwtbXFndWdSQXQ2Tkp2RkhuSHVBbFRPTy1qX3pHMnBHUG14aHpXMENsaFNMZEJ6OXlPZXpaSmtWY3JJNWxacVU1V2tQdUUxTmlsLVRqbnI4bVo4TEpWdHpVUUdvTXVDOFlWVXNORGwxU1VISDZVSF9KTVdaNFJnVkdJbUJwZkJyOU5jRTJackNRYkIzVm3SAaIBQVVfeXFMT2lqbFhiLUlzODBlYmVlZURjWnl1RTZDWmhpZUtObDY0bWJzMG0zVEZTMVBUaFlRa1hYaHloRi1wUGljLVpYX1R4R3BHMG05MWNRNFRxU1ljMXc2TXVLU2dhYUdpM3labVpTUGhtQnZrRWRuZFM3T0dHZXZlOVZMdk5WRWhuUm02Qm1BZUx0M1N4TFI0N2NoMHBMTGFyS3l6dkh3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 山形県山形市 土樋の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOc3Z5dXBzRjNSSHcxaDFOZFBnRzZFR21ZdzhBNDFfOUJWejd5b3gxeFN0LXZHUWx3X0J6ekRUeUdjNjVXUmxzR2NnX2d4VklFaDZCeWxrX3BhM1VwLWU3bmJIcVg1dnZqUWxoVUd2bmxwdDNlZEJ6dFdORW9GWWlRLUtaRTB6dkVxWHZqbGhVSE5hVHF5aDlaNGxwYnnSAaIBQVVfeXFMTlNBd19VQXFuMFFqdFNTSmJrVDZLTXhaNkI2eUE2NmZpTmtvemFhNzdfOFRjZnltaUtKemhkeGJzSUtHTVp5VEhaek9sNDc0NEViTmlnSHc5WndNNk1oXzdHbElfdWkyVmp2dGtVTGNpLUVMUWxydVBHY1lJMDJ2WHpTYzlzMWI1WmJjYThIMHJxbWdpMnlOOXlReU1MYXVJTWx3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 北海道根室市 酪陽の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPN0dic3J5cjRvOHRIM0hkZzdZMUlCaWdpaEh1ZUFqSFFDMF93eGI5RHlUS0t1a2hoOVBPZFZGOHd4OUc4ODVWbHE5TEVkcGxIUmNtS2NBSjVYem0tc3NHQjhuQXBBTlZ2TGExM1p6U2NYUVZhdVJXR1R5emx0Q1M3eEpRMXYwQWc2eW1aNUdmeU5KemxpNl9vYlh1U0fSAaIBQVVfeXFMTjFhSGllRDFYbjQtR0RVVUEwWTd1cmp6WkFEWUtSWUdpaTR3YmJhWXczdmZfMkx1RTJIV0J6RU5JdVRCeVZmcXd0cnhUN084TExwV2l4ZEc1eFc0ME9wd1R2SE5WLUc5Ujlub09Mam9md2hsTktwVjB5dGJnb3dfOWdtTUZNbldDaUJPb3M3UkZBNnUyNlF4ZlliR3YzRTE3ZlZn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 北海道士別市の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 奈良県五條市 西吉野町神野の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 奈良県十津川村 小原の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 兵庫県三田市 福島の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPZkNjZWRac2hISnlYLTI3LWROZHA4NWlyRlZwQl9lS2NOMXRnWWNuZ1RTamtmVzZVaF9nNWwxQkVNRjZRbTg5bHpsVzVrSWtFTF9yNTZGQkxJaGxWNURWLTFkSThmdHIyWmRKcWUwVk4zaExQVFh4aGRLTFlQTHlBVHgxVS13NUI5UXVmUjhCZ3M5V3RmQWhkSmpGMy1CdlFFRlHSAaIBQVVfeXFMT2ZDY2VkWnNoSEp5WC0yNy1kTmRwODVpckZWcEJfZUtjTjF0Z1ljbmdUU2prZlc2VWhfZzVsMUJFTUY2UW04OWx6bFc1a0lrRUxfcjU2RkJMSWhsVjVEVi0xZEk4ZnRyMlpkSnFlMFZOM2hMUFRYeGhkS0xZUEx5QVR4MVUtdzVCOVF1ZlI4QmdzOVd0ZkFoZEpqRjMtQnZRRUZR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 広島県庄原市 西城町小鳥原の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOTGhzeVlSUVVUclBpd2tMLTh3NHVtd2FPUnZDbHhFa1ZYTHhZWFE5MlZ6RUt3VzNFZXRXVkl0Ql9PUm9Qd2x6QWc3MDg0T3p6TERMQTlsMWF5dVpfUG5hdWdjQnlsOTdONjZyS1hmeHFCNzYxa2JyVUVJT1FxeWU0NmczdWhWdTE5X3BUQ1ZTcVBPdmpBbXRvVWtLenHSAaIBQVVfeXFMTlgwOXJySnI4TW1KaE1rSnJfeEl5NC0zWFdaTzg0R3Q2YThMQTdHYm0xcnd2S0duYmhqcUVnVmpVRVpsMnFYNjhaZHpsTHlicGs1OEFQUmdST3ZrTWh2cDdMZm1HSWRMN01Yd3hMdFJ1VXZqYnhZV0NQb3BDanhrMFhtc3dFb0ZjeGgySHNsOUhURmtkaGhvamdTamtqTWJtaXZR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 長野県白馬村 スキー場の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE0wQURrS3dLeWV4bmYtVk12QVBQV2VoSUlOeFFlbUxHZFBnSlZLOGRmNFNZbmYwaWxZd1RCLWh0MmVIel9vX1E3NFhTdFp5UC0tTlM3Rml5TS1lLWozU0NZ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 福井県福井市 田尻栃谷町の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 愛知県豊田市 西中山町十七屋の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月3日 栃木県佐野市 路上の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5rRlNQUW5ndXdoOG1uXzI3NTZXZk1oeE9scmV1OVQtUGQ5SFdNcEN3TXV6a3BJMVJHWVRDdE1MbjhfcC1UM3JwTk1ZS1Fsc3FEOVhub1p1Q0xuSVE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月3日 群馬県みどり市 東町小夜戸の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNdzF0UWQ2Wmc2ajFUS1JlUkxFY0JuNk14ckhGWnN1M0pseXgtZ2xNN3RvZWkwLWNkMndCQ3B5b1hseWVRcW05TGtvQkg0RTZBT3h4bzJJZHR2cmtlMHZieHdhZDlmYlREemZjc0lIeVlQOEZhN3pxdlprdDlGaGNaRzdmSEd5R0lPNFk1VnlkOG9leUxzX0hIOGJHdUTSAaIBQVVfeXFMTjNBY3B4WHU1b2Y1T2JtMFg4dlFxbm5leHFMTHZrUlNfNS1sLWtkb1A1cWZRaHgyZ24tTjdIcjZPMFhOM3lnWU9WQ25MN1RYYkJIYXJsQ2M5TEdya1FKOFg1Z25ETlcyamdqUGgwMTRabGw5S1F5c2NiR0NLQjloSmhJbTlYOUVpVjVSR2lrRFVKOGN2UGVLN1p4aUJxLVcxeXh3?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"岩手県","count":4},{"pref":"北海道","count":2},{"pref":"奈良県","count":2},{"pref":"広島県","count":2},{"pref":"栃木県","count":1},{"pref":"愛知県","count":1},{"pref":"山口県","count":1},{"pref":"福井県","count":1},{"pref":"長野県","count":1},{"pref":"群馬県","count":1},{"pref":"和歌山県","count":1},{"pref":"山形県","count":1},{"pref":"兵庫県","count":1}];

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
        <span>対象期間: 2026年12月3日</span>
        <span>·</span>
        <span>公開: 2026-12-04</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={19}
        periodLabel={"2026年12月3日"}
      />

      <h2>主要事案の概況</h2>
      <p>2026年12月3日に記録された事案において、交通機関および公共施設周辺における重大な事案が確認された。和歌山県高野町では、南海高野線の高野下駅付近において走行中の列車とクマが衝突する事故が発生した。当該記録では周辺に複数の個体が存在していたことが言及されている（※1）。線路上および駅周辺という交通インフラにおける遭遇事案であり、周辺に複数個体が滞留していた状況は運行および利用者の安全管理上、極めて警戒すべき事象である。</p>
      <p>公共教育施設および都市環境への接近としては、広島県廿日市市津田において、小学校敷地でも目撃された旨が報じられた（※2）。児童生徒の活動領域への侵入事案として留意される。また、岩手県盛岡市では、松園一丁目の公園付近で親子グマ2頭が目撃され、西に向かって移動したことが記録されたほか（※3）、公園を徘徊するクマの親子（※4）、住宅地付近における成獣1頭の目撃（※5）が相次いだ。公園や住宅地といった生活圏内部において親子連れや成獣が確認されている。</p>
      <p>さらに、山口県山口市阿東蔵目喜では、イノシシ用くくりわなにクマが錯誤捕獲された事案が確認された（※6）。農業・林業被害対策用の罠への誤進入は、捕獲時の接近リスクや地域管理における対応を要する事案である。</p>
      <h2>地域別出没動向</h2>
      <h3>東北地域</h3>
      <p>東北地域では、岩手県で4件の出没が記録され、全国で最も件数が集中した。盛岡市内では公園を徘徊するクマの親子（※4）、住宅地付近での成獣1頭（※5）、および松園一丁目における公園付近での親子グマ2頭の目撃（西へ移動）（※3）が確認されている。盛岡市内の公園や住宅地周辺といった都市近接エリアへの出没が重複して確認された。加えて、岩手県北上市飯豊10地割においてもクマ出没が記録されている（※7）。また、山形県山形市土樋では、クマ出没の可能性が報告されている（※8）。</p>
      <h3>北海道地域</h3>
      <p>北海道では2件の事案が記録された。根室市酪陽においてクマの出没が確認された（※9）。士別市朝日町中央4527番地では、あさひパークゴルフ場南側天塩川河川敷において、午前7時00分に足跡が確認されている（※10）。河川敷やスポーツ利用施設周辺において足跡痕跡が発見されており、水系沿いの移動が示唆される。</p>
      <h3>関西地域</h3>
      <p>関西地域では、和歌山県、奈良県、兵庫県で事案が記録された。和歌山県高野町では高野下駅付近の南海高野線でクマとの衝突事故が発生し、周辺に複数の個体が確認された（※1）。奈良県では五條市西吉野町神野にて13時00分に出没が記録されたほか（※11）、吉野郡十津川村小原にて15時15分に出没が確認されている（※12）。兵庫県三田市福島では、クマ出没の可能性が報告された（※13）。</p>
      <h3>中国地域</h3>
      <p>中国地域では、広島県と山口県において事案が記録された。広島県廿日市市津田では小学校敷地でも目撃されたと報じられている（※2）。また、庄原市西城町小鳥原においてクマ出没の可能性が報告された（※14）。山口県山口市阿東蔵目喜では、イノシシ用くくりわなにクマが錯誤捕獲される事案が発生している（※6）。</p>
      <h3>中部地域</h3>
      <p>中部地域では、長野県、福井県、愛知県で各1件の出没が記録された。長野県白馬村のスキー場において、クマが目撃されたと報じられている（※15）。福井県福井市田尻栃谷町では、20時00分に幼獣1頭の目撃が記録された（※16）。愛知県豊田市西中山町十七屋では、道路を横切るクマらしき動物が目撃されている（※17）。</p>
      <h3>関東地域</h3>
      <p>関東地域では、栃木県と群馬県で各1件が記録された。栃木県佐野市の路上においてクマが目撃されたと報じられている（※18）。群馬県みどり市東町小夜戸においても、クマの出没が確認された（※19）。</p>
      <h2>記録概要一覧</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">地域</th>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">市区町村 / 地点</th>
              <th className="px-3 py-2">事案内容</th>
              <th className="px-3 py-2">ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">盛岡市 / 公園</td><td className="px-3 py-2 text-xs">公園を徘徊するクマの親子を目撃</td><td className="px-3 py-2 text-xs">（※4）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">盛岡市</td><td className="px-3 py-2 text-xs">住宅地付近で成獣1頭目撃</td><td className="px-3 py-2 text-xs">（※5）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">盛岡市 / 松園一丁目</td><td className="px-3 py-2 text-xs">公園付近で親子グマ2頭目撃（西へ移動）</td><td className="px-3 py-2 text-xs">（※3）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">北上市 / 飯豊10地割</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※7）</td></tr>
            <tr><td className="px-3 py-2 text-xs">東北</td><td className="px-3 py-2 text-xs">山形県</td><td className="px-3 py-2 text-xs">山形市 / 土樋</td><td className="px-3 py-2 text-xs">クマ出没の可能性</td><td className="px-3 py-2 text-xs">（※8）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">和歌山県</td><td className="px-3 py-2 text-xs">高野町 / 高野下駅付近</td><td className="px-3 py-2 text-xs">南海高野線でクマと衝突、周辺に複数</td><td className="px-3 py-2 text-xs">（※1）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">奈良県</td><td className="px-3 py-2 text-xs">五條市 / 西吉野町神野</td><td className="px-3 py-2 text-xs">西吉野町神野にて13:00に記録</td><td className="px-3 py-2 text-xs">（※11）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">奈良県</td><td className="px-3 py-2 text-xs">十津川村 / 小原</td><td className="px-3 py-2 text-xs">小原にて15:15に記録</td><td className="px-3 py-2 text-xs">（※12）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関西</td><td className="px-3 py-2 text-xs">兵庫県</td><td className="px-3 py-2 text-xs">三田市 / 福島</td><td className="px-3 py-2 text-xs">クマ出没の可能性</td><td className="px-3 py-2 text-xs">（※13）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中国</td><td className="px-3 py-2 text-xs">広島県</td><td className="px-3 py-2 text-xs">廿日市市 / 津田</td><td className="px-3 py-2 text-xs">小学校敷地でも目撃と報道</td><td className="px-3 py-2 text-xs">（※2）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中国</td><td className="px-3 py-2 text-xs">広島県</td><td className="px-3 py-2 text-xs">庄原市 / 西城町小鳥原</td><td className="px-3 py-2 text-xs">クマ出没の可能性</td><td className="px-3 py-2 text-xs">（※14）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中国</td><td className="px-3 py-2 text-xs">山口県</td><td className="px-3 py-2 text-xs">山口市 / 阿東蔵目喜</td><td className="px-3 py-2 text-xs">イノシシ用くくりわなに錯誤捕獲</td><td className="px-3 py-2 text-xs">（※6）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中部</td><td className="px-3 py-2 text-xs">長野県</td><td className="px-3 py-2 text-xs">白馬村 / スキー場</td><td className="px-3 py-2 text-xs">スキー場で目撃と報道</td><td className="px-3 py-2 text-xs">（※15）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中部</td><td className="px-3 py-2 text-xs">福井県</td><td className="px-3 py-2 text-xs">福井市 / 田尻栃谷町</td><td className="px-3 py-2 text-xs">20:00に幼獣1頭目撃</td><td className="px-3 py-2 text-xs">（※16）</td></tr>
            <tr><td className="px-3 py-2 text-xs">中部</td><td className="px-3 py-2 text-xs">愛知県</td><td className="px-3 py-2 text-xs">豊田市 / 西中山町十七屋</td><td className="px-3 py-2 text-xs">道路を横切るクマらしき動物を目撃</td><td className="px-3 py-2 text-xs">（※17）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">栃木県</td><td className="px-3 py-2 text-xs">佐野市 / 路上</td><td className="px-3 py-2 text-xs">路上でクマ目撃と報道</td><td className="px-3 py-2 text-xs">（※18）</td></tr>
            <tr><td className="px-3 py-2 text-xs">関東</td><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">みどり市 / 東町小夜戸</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※19）</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">根室市 / 酪陽</td><td className="px-3 py-2 text-xs">クマ出没</td><td className="px-3 py-2 text-xs">（※9）</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">士別市 / 朝日町中央</td><td className="px-3 py-2 text-xs">7:00 天塩川河川敷で足跡確認</td><td className="px-3 py-2 text-xs">（※10）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>リスク評価</h2>
      <p>2026年12月3日の集計データに基づき、出没動向における環境および空間的リスク要因を評価する。</p>
      <ul>
        <li>季節要因と活動状況: 12月に入った冬季初頭の段階においても、成獣だけでなく親子グマ（※4・3）や幼獣（※16）の目撃が確認されている。一般的に冬眠期へ移行する時期であっても、活動を継続している個体が複数地域で観察されている状況が浮き彫りとなっている。</li>
        <li>餌資源と誘引環境: 山口県山口市におけるイノシシ用くくりわなへの錯誤捕獲（※6）や、道路・スキー場・河川敷（※15・10・17）での痕跡・目撃事例に見られるように、農林業地帯や山林隣接エリア周辺において個体が活発に移動している痕跡が確認される。</li>
        <li>人口圏・交通網への接近度: 盛岡市の公園および住宅地付近での複数事案（※4・5・3）、廿日市市における小学校敷地内での目撃（※2）、佐野市の路上目撃（※18）、豊田市の道路横断（※17）など、人間の生活圏・インフラへの接近が頻発している。特に南海高野線における衝突事故および周辺での複数頭目撃（※1）は、交通網に対する物理的な影響を伴っており、人身および交通安全上の警戒水準を高める必要がある。</li>
      </ul>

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
          <dd>2026年12月3日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-04</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-04</dd>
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
