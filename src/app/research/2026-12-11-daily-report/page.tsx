// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年12月11日 / mode: daily-report / 生成日: 2026-12-12
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-12-11-daily-report";
const TITLE = "2026年12月11日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年12月11日における国内のクマ関連事案は計18件が記録された。人的被害は確認されていないものの、埼玉県秩父市を中心とした関東地方や東北地方、関西地方、中国地方など広範囲で目撃や痕跡の確認が相次ぎ、生活圏周辺への接近が目立っている。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-12-12",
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
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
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
      "title": "2026年12月11日 北海道遠軽町 丸大の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNeHZkdDNsek9KRGYxUjF3UERQNlhTZW9Id21LYmxiaXkwS1VyMXVRVXlPVFNjLVBSVDFGZ3dLdjMyWkZZajVPX1ZfWjdzYmZkY05rNHYxVkJVSXByamNQT0pQSVlsdjE5THk3bVBBZ3RJZlNzbTJqdDBBdXJFcUJ4QVAzTlkxYzFVamNMbTgzM2lfckFmWGhRTDZGci3SAaIBQVVfeXFMTUU5aDBRdHJLTnBJR1VTZl9SeXRpQktaeVItcDQ4NUc0dExoRVI1eVdMLVp0SXI0ZndKbmEzQng2Tkc1RG9pMWhxZHR0WWtyVzRvbjlhWVp0T0pQb2hCYXJkYWJpRzB3WGxDT24xZVVIVG9vdEVmRjZRNFdQenJIVUFDbWZtLTRDZ29KZzg3eWJ5c1h5Rm1OUjF3WTdPQ3JMa1pB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 青森県青森市 桑原稲葉の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQRzV2MnV4dV9OZ0MyRWxVdi1rMHljdklBZ0hRUUxBWHRpV29hUkQ0V2xyNjhKUVhmOTd4SnY0bXRrT1F2YUZWajMzMTMzMXVaa3JYZWtxZTlpU1UxOHRUSExxMk93SUhfOTQxQVh1Z0luTHRNeUpyOGk0WXltVWIzSC0zQ1EyOFJ5bXdMV1BjNkNXR005dkFtTU5LYlnSAaIBQVVfeXFMTWg5YUhMclI3WnZtNVFQMm5tVEw1eTg5MURoRmJITV9XSlI5Z3pTOVpJUnA1QjFDSmd2RnZqYnhoSmJKcnRyLWg4cTNWdlNpTU9FcTFQY2hueFkzZ3BfcnBaOVM2TUlwbnNzaGtockFIcHVROXRWZ1dzQ2ZKV2VLMjlqY3Y0X2VrMkI3eENqb2JiYktKakxmRVk1RTRVcVVsSGt3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 青森県田子町 田子風張の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPNnRCRnlzOXJJRlQ3SmlvZ19zOGxVT1pEU21vU09UZWhrcTc0anotVENQVlRWazNvaHNvdHJPaS0tSHBveTl3V0hJdzNKeWQxYVlPd1BvRVJKZDVNZUZzclF4RFZBalUzekgtZF9HUFNqbkJ4TnEyX1UxaDYwZ2tseDdPR1M1Z09iMXB2bnpuRHMtQk0tV2dINjJmMk_SAaIBQVVfeXFMTUw1M2JhLW9RWXJreHMxMEgyOHpsYkF2VU90SldGNWVrM1FlN0xiWUFKVWJuX1ZXa0pyMFBfczdUNGpOQkZ2T3pSWkxWV2wxNnkzcmpkVHpaaGJrVTduVF9sV1NHX0hIUDQ5cTRnZDNaaXJlQXF5dDBBWlcweE9CeUNtamxkZXlQSHplakUxMXNOR3p4OHdXTnJ3YTMwZjBlYlRR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 青森県田子町 田子中学校の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE5kSWt5Q1Rqc190ZDV4WFpVbDJjdzc0dVFkNDhCR2RFYlJCLXVvdUJkSGF5bG9uQi14ZVVWQnhWMWlrVjduWVQwV1ZxWQ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 岩手県花巻市 金矢第５地割の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNT05lS3dRMlItQ1JkM1h1U1BmZV9kUU9WMmFPRUFodzl1WlVHczZDakpZMW1nWkpjekdvQUxMVllGWGhSMUs3NHFsUlFLNThrZDlveFBBMTVnSHRBSkxjWFdlM1hhZDdUbDlxYnE2d1c3ZDV5X09aTEJ2U3BFN0NJSUEzQUhkbVUwTGpDdFVYeE9jaWJTaFBkRUZHWknSAaIBQVVfeXFMTzJfcnNuNURMYmFhX28tS0VBUllkYlBzVFFVZUlRYzBDNDJ6Z29HZi1zbGhqRTB5TFdNa1BybE5LcUZ0cXVoeGtVZ2ZpbC1qRjBGZ1pWU0lmd2l5QmNnNEdkQzBfOHdhMDAxYUpYbS1RU3FRandTVHpocXMwWXpOTER6Tm5qeHp1UnR3YXpzWXlqNDlrYW5tMzcwOVdPbXVmYVhn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 岩手県奥州市 胆沢小山二枚橋の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNOVhpRWtvdk40X0llOHpOSXVxVm9Tbld5YURUR1VzaWd1TG9Ecmh1Ry1GQ0tIanJzZGpHZ1ZGNDRMY0w1bmtFc3NQQktzY0NwV0QyMUZma1pDQ2hQNXFKNkhGN1M2Y1VWTU5pMkNWaXVGY05qMzNFblF5Nk5uS2hfR0c1R2VMUExJbk1wcFBpRUlSMjhOa3EwX1NpcDPSAaIBQVVfeXFMUGFDNVl5MXFQVDFla0JzOGNrbVNmRURLNGlSM0tNZHl3Y3p0R04zTmhMVERJYVFlTmFyc2FTdnNpdGNhRFBQdnFvTG9IdGprcXlYWWxBcTduRC1RbjRkejR4RGhZYml3QVRSN1B1R0RhdDNWUzBkRDJreTU4OWJGdndYR2NNZm12RUNJZXlpWXZDNjBOcWVjRFRKLVdseFU5cnp3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 宮城県石巻市 北上町十三浜丸山の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPR0tmZmxucmdNdmQ1M2FUb2hLdXQ5eUdUcS1FU2NCXzFWQ21EQzZiYkdFVksyaUVkOXB2UzB0MnJlalkySlM3NDJ0aDNLTFhyLTlYWHNzZm8zRVc4RFdBRlRvN0l4aDVZOFg3UUt0aUR5eWxhUU5kWmN5RHMxSm4wZHNmUW16N1FrMFI3SmxjU1FVdzgzRm1CRld4Q0XSAaIBQVVfeXFMUFNzSHVMMU1hdnNuajZlMWExQXNET2ZMNkpOYl9qajRrY2twWG5JRDlmMHJmeHRwQkxadkZJRGZxcEpLRktnNWNqN0pVLThkd1QtWEh3WmdubDNUd3U5bnpHNWVzSFAxR29pOXNRZUg5djhOcGpfaXE1MVFkaWM3ekk4S1J2bUd6TEljYjZ2OUhXRkRyZTVSOWJkaXZzWWVJOFN3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 埼玉県秩父市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9BQXhKbHVFMzZ2V3A0WVNET1RyMjVvXzRlY29jbjQ0bzR4d0tEb1BEX2pDc1pLVmhWb3hWTVBiZVRvYUxzcTIzR18tRDIyNXNrQVlmekJ5YlBqdw?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 埼玉県秩父市 下影森の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOOEtZcFNXZ3ZkQmtGa21VOTU1VjZXQnM1WThWaVBCZEhSWnBFeFRpYkQ4d3FKZzN4RG9TaXVCYnYzdXQwVlF0dDE5TDBZUE93RVFRM0FKNmJ6YmpMZVYxdy00MGQzdWhvRVo5YU81aDVVc0dNZDlYWjRuS0RNcjczNHA5TlluRjRxLXQ5aDNlekpkUEpCdGtXbVBFUHLSAaIBQVVfeXFMUEdaWjNtWEQwamFwc1JVdVpJMnpRYkJTcFNvNUNCN1N0RkxzWkZ2c3dSb19rVnE5SzFYNXBDQ3l2dnVVc19MSnQ5Tkt2WUQ5N3RDMzByMmZKRnhwN0loT3B0WmN3MFJaNnRQRkNwWjZkTnQyYlVwUkFSTGdPVW91eTllNy1yTnB2VWhOVXRTcFB4eXAwSWNPQlNTUFl6aWJZYmd3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 埼玉県秩父市 秩父市下影森地内　秩父市スポーツ健康センター北北東50m付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月11日 埼玉県秩父市 上影森の出没情報",
      "url": ""
    },
    {
      "title": "2026年12月11日 埼玉県秩父市 秩父市上影森地内秩父市スポーツ健康センター西側230ｍの出没情報",
      "url": ""
    },
    {
      "title": "2026年12月11日 東京都八王子市 上恩方町の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPRE9vUnN4aldMNHpyTklSdHViRVBBdGVZZEljS0ZFNkU4VHE3YjE4bkU4RTdKTmZsOHhEdTYyUno3TG9FcmdCeHFSeHRBaHV2QVNpY3Zxc014Y2lXUjlDaUdfNnlERzBFTE90VGtvWXdZak82RjV0VzY0Vlg5T2NHRmRKVUhBRTJqNUJLYnRQcHY3NkxxaGhVSXIxV2rSAaIBQVVfeXFMTnZ2WVp0eGpxRmFvVWw1U3pfRUxLRTNtNjJJUlY4aWZsMWpTMWdjaWNhY0s5YkllSGZ2OFZpbFBVaVRPZHZnU3ZFR21KbkR3alQ5X0pXMTN0d2FaNVdiUDVMRXJwYU4wRUk3cnRaQklpa1ozZGVVbFVlSmtGVm9VN1B2ckY0ZWpvWWZGQmQwSVZvRTJzT2c5bGltYVcwM3dubUxR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 岐阜県山県市 岩佐の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNbDVsek4yV01XRlM3Uk1kUHI5VDZyVjIwb1VqTEtVbS0xNENHRVhmbVFQQm9hakpPSmJSOFNwMWRYcXlNeTEtUGxGeTFJUUU3RTNodmRSamhlWEtEWlllNENxQXBLTkNLclhHZkZYakFrbWJWREZDT0xDMWp1Mm95X01teDBndW9KLVhTeWMyREEyTEFiZ1kyRTRDQjLSAaIBQVVfeXFMT1VLbGZDNDBhSUxyZUo3R0wzb2tlOC1kVVIzSWluSFA4TjMzLTJfTTVGVGw3RjNLM011OWtQRmVtZWcxemZpWkRiTWJzQjBTWHctWllnWU9obEFyXzlkWk1YYk5fNFVsMUFMNDQxckltM1ExVDNlcTlZVUpvYWdMSVNwWVJ6Wkc4eWNhZ2VpY2xvSFJBY2hBMWRjSXF3cF9tNlNB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 京都府宮津市 日置の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOUWRsSmc3RjZQQXN1S1pEcEJfelowUV80M1FHNDBuYnlWUldIX0RzSzJRWUFFcnNPZ0Fza2tZY0gzYjFaVVFMaklvYm1EWlQ0NHZKMDBrX3c2MW4yOHg2ZXo5YW9Nc0ZMNENvQW1vMnM1YWFlMF9URmFySzFVRUhBR1ZKLWt1MlVMd2dZcGVGSThmanpXaUxLeXBqSHrSAaIBQVVfeXFMTTFwTWVaZ1pzbU5ETlA5UHVTY0s1WG1VTm1tdDYyWVZoRHpXcTFDRnBYaUZXZEt3S29hTG5ydUpoUm5HN3Y2ZU5uSksxTWdiLUZHamZqT1U1b2VkMjhXVncwTTg2bTRTeWJNMnR1Ymp2THlCcGZSeGVBb0FDQ2VRNkc5MGZwRUxVT3Fqcl93MXBVSUJkT0tIaXlWMm1IUGFWWEZn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 京都府綾部市 十倉名畑町名畠の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQTmpSbDBEVFpReEUtdWpKc3NfVXAta1doNW5lWTNBeWIzbjBRWVlTdXpxS01STmM0Q3FJMEgyS0xMajhWSWFuWlcwdG5BMVdGUkNJcW9jUzk5a2tTMjRPdDJfOFk0WUx2SzBQTW1uTjgtOEdOeWdQSDhCeFFxSU5CeVVfSm0wZVNOclN0Z0JkUmRpRV9Jc0N0NEpMRmnSAaIBQVVfeXFMT1RuZzN5RmpKTzRsZzAwc1lPOUVGZ1JtQUd4VlYxTU1hcUV6Y3hNS2h1SzdWR0Q0Q0lqZGM0R1VUd0huSmpCdTZ4ems3Ql81NHhDaUZ2UW1LbHlISGxURE9XZi11Rm5uVjF6Vy1YbzFoRnBvOW5qdVp2NEhxMW5Vb1gtZFhEZ1JBNzYtZTVuREVTQ1d5b0FWVlZxOFE5Xzd6eThB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 島根県大田市 石見銀山センター付近の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE1pUmd4QjZZeFRHMTBweXR4bG1IZGpDOFZkY19oZWZmU0NDRmhXd2xlc3hxbFFvYzBGMWlhOEdzU21SaklxOW1ZY2dOZ05VSnlPZjMwZ2hlaGRiaVVYZmJJYWc3OC14a1RFRTVGSVBJZ3F0T2NYaWVidHJhMFRjZEk?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年12月11日 島根県大田市 温泉津の出没情報",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE1pUmd4QjZZeFRHMTBweXR4bG1IZGpDOFZkY19oZWZmU0NDRmhXd2xlc3hxbFFvYzBGMWlhOEdzU21SaklxOW1ZY2dOZ05VSnlPZjMwZ2hlaGRiaVVYZmJJYWc3OC14a1RFRTVGSVBJZ3F0T2NYaWVidHJhMFRjZEk?oc=5",
      "site": "報道"
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"埼玉県","count":5},{"pref":"青森県","count":3},{"pref":"京都府","count":2},{"pref":"岩手県","count":2},{"pref":"島根県","count":2},{"pref":"東京都","count":1},{"pref":"岐阜県","count":1},{"pref":"宮城県","count":1},{"pref":"北海道","count":1}];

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
        <span>対象期間: 2026年12月11日</span>
        <span>·</span>
        <span>公開: 2026-12-12</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={18}
        periodLabel={"2026年12月11日"}
      />

      <h2>概況および主要事案の動向</h2>
      <p>2026年12月11日の集計において、国内で確認されたクマ関連事案の総件数は18件であった。都道府県別の分布をみると、埼玉県が5件で最も多く、次いで青森県が3件、京都府、岩手県、島根県が各2件、東京都、岐阜県、宮城県、北海道が各1件となっている。当日において人的被害の発生や緊急銃猟に関する直接的な報告は確認されていないが、学校敷地周辺やスポーツ健康センター近隣など、人間の利用頻度が高い地域や施設周辺での目撃事案が報告されている。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">報告件数</th>
              <th className="px-3 py-2">主な確認市町村</th>
              <th className="px-3 py-2">事案の主な傾向</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">埼玉県</td><td className="px-3 py-2 text-xs">5件</td><td className="px-3 py-2 text-xs">秩父市</td><td className="px-3 py-2 text-xs">特定の運動施設周辺および居住地域での目撃</td></tr>
            <tr><td className="px-3 py-2 text-xs">青森県</td><td className="px-3 py-2 text-xs">3件</td><td className="px-3 py-2 text-xs">青森市、田子町</td><td className="px-3 py-2 text-xs">中学校付近での目撃、集落周辺での出没および出没可能性</td></tr>
            <tr><td className="px-3 py-2 text-xs">京都府</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">宮津市、綾部市</td><td className="px-3 py-2 text-xs">地域内におけるクマの出没確認</td></tr>
            <tr><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">花巻市、奥州市</td><td className="px-3 py-2 text-xs">地割・小山地区などにおける出没確認</td></tr>
            <tr><td className="px-3 py-2 text-xs">島根県</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">大田市</td><td className="px-3 py-2 text-xs">観光拠点周辺および集落地での目撃確認</td></tr>
            <tr><td className="px-3 py-2 text-xs">東京都</td><td className="px-3 py-2 text-xs">1件</td><td className="px-3 py-2 text-xs">八王子市</td><td className="px-3 py-2 text-xs">山間部近接集落における出没痕跡の発見</td></tr>
            <tr><td className="px-3 py-2 text-xs">岐阜県</td><td className="px-3 py-2 text-xs">1件</td><td className="px-3 py-2 text-xs">山県市</td><td className="px-3 py-2 text-xs">地域内でのクマ出没の可能性の確認</td></tr>
            <tr><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">1件</td><td className="px-3 py-2 text-xs">石巻市</td><td className="px-3 py-2 text-xs">沿海・河口部周辺地域での出没可能性の確認</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">1件</td><td className="px-3 py-2 text-xs">遠軽町</td><td className="px-3 py-2 text-xs">農山村地域におけるクマ出没</td></tr>
          </tbody>
        </table>
      </div>
      <h2>地域別の出没状況と分析</h2>
      <h3>北海道地域</h3>
      <p>北海道地域においては、遠軽町丸大においてクマの出没が1件記録されている（※1）。この地域における出没事案は単発の報告であるものの、厳冬期を目前に控えた時期においても個体の活動が継続している実態が確認されている。</p>
      <h3>東北地域</h3>
      <p>東北地域では計6件の事案が確認された。青森県においては3件の報告があり、青森市桑原稲葉でクマ出没の可能性が記録されている（※2）。また、田子町では田子風張においてクマの出没が記録されたほか（※3）、発生日は不明ながら田子中学校において体長50〜60センチのクマが目撃されたと報じられている（※4）。体長情報から若齢個体または幼獣である可能性が考えられ、教育施設周辺という人の往来がある環境への近接が確認されている。</p>
      <p>岩手県では花巻市金矢第5地割（※5）および奥州市胆沢小山二枚橋（※6）においてそれぞれクマの出没が記録されている。いずれも内陸部の地域であり、定常的な移動や採食活動に伴う行動と捉えられる。さらに宮城県では、石巻市北上町十三浜丸山においてクマ出没の可能性が報告されている（※7）。東北地方全体において、北部の教育施設近傍から南部の沿岸寄り地域に至るまで、断続的な出没が確認されている。</p>
      <h3>関東地域</h3>
      <p>関東地域では計6件が記録され、本報告期間において最も事案が集中した地域となっている。埼玉県秩父市では集中的な情報が寄せられており、同市内での目撃通報（※8）のほか、下影森および上影森の近接エリアにおいて複数の確認がなされている。下影森ではクマ出没が記録されているほか（※9）、秩父市下影森地内の秩父市スポーツ健康センター北北東50メートル付近において目撃情報が記録されている（※10）。これらは同一エリア周辺での出来事である。</p>
      <p>また、同じく秩父市の上影森地内においても出没が確認されている（※11）。具体的には秩父市上影森地内の秩父市スポーツ健康センター西側230メートルにおいて地元住民による目撃が記録されており（※12）、下影森の事案と同様にスポーツ健康センターを中心とする半径数百メートルの範囲内に活動が集中している状況がうかがえる。東京都においては、八王子市上恩方町においてクマの出没痕跡が確認されている（※13）。直接的な個体目撃には至っていないものの、山間部と生活圏の境界部において痕跡が残されており、個体の徘徊が裏付けられている。</p>
      <h3>中部地域</h3>
      <p>中部地域においては、岐阜県山県市岩佐においてクマ出没の可能性が1件報告されている（※14）。具体的な被害や直接目撃の詳細は示されていないものの、生息域からの移動経路や潜在的な出没リスクに対する警戒が必要な状況である。</p>
      <h3>関西地域</h3>
      <p>関西地域では京都府において2件の出没が記録された。丹後地域の宮津市日置においてクマの出没が確認されたほか（※15）、中丹地域の綾部市十倉名畑町名畠においてもクマの出没が記録されている（※16）。京都府北部から中部にかけての山間地域に沿った集落地において、活動個体の存在が確認されている。</p>
      <h3>中国地域</h3>
      <p>中国地域では島根県大田市において2件の記録がある。発生日は不明であるものの、石見銀山センター付近においてクマが目撃されたと報じられているほか（※17）、同じく発生日不明として温泉津においてもクマが目撃されたと報じられている（※18）。観光・文化拠点や集落の近傍における目撃情報がそれぞれ確認されている。</p>
      <h3>四国・九州地域</h3>
      <p>四国地方および九州地方においては、2026年12月11日を対象とする出没や目撃、痕跡等の記録は報告されていない。</p>
      <h2>リスク評価</h2>
      <p>本日の集計データから抽出されるリスク評価は以下の通りである。</p>
      <ul>
        <li>季節要因: 12月中旬という冬期への移行期にあっても、北海道から本州西部に至る広い範囲で活動個体が確認されており、完全な冬眠状態に入っていない個体が活動を継続していることが示されている。</li>
        <li>餌資源の動向: 田子町での体長50〜60センチの比較的小型な個体の確認や、各地での生活圏周辺への接近は、生息地周辺における活動および移動が依然として行われている状況を示している。</li>
        <li>人口圏接近度: 埼玉県秩父市におけるスポーツ施設近隣での複数回の目撃や、青森県田子町の中学校周辺での目撃、島根県大田市の拠点施設付近での目撃など、公共施設や住民生活圏への接近が顕著にみられる。</li>
        <li>総合リスク: 人的被害そのものは報告されていないものの、秩父市のように同一施設周辺の複数地点で目撃が相次ぐ事例や、東京都八王子市のように痕跡が残される事例が確認されており、生活動線とクマの活動域が交錯する地点での偶発的遭遇リスクに留意が求められる。</li>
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
          <dd>2026年12月11日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-12-12</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-12-12</dd>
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
