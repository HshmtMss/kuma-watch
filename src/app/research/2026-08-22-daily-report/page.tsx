// auto-generated: research-report v1
// このファイルは scripts/generate-research-report.ts によって自動生成されています。
// 期間: 2026年8月22日 / mode: daily-report / 生成日: 2026-08-23
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ResearchPlaceLinks from "@/components/ResearchPlaceLinks";
import ResearchPrefChart from "@/components/ResearchPrefChart";

const SITE_URL = "https://kuma-watch.jp";
const SLUG = "2026-08-22-daily-report";
const TITLE = "2026年8月22日 国内クマ出没事案の時空間分析と分析報告";
const DESCRIPTION = "2026年8月22日のクマ関連事案は全国で総計77件が記録された。青森県十和田市の十和田湖畔で観光客がクマにかまれ負傷した人身被害が報じられたほか、北海道や東北地方、関東地方、中部地方などを中心に、市街地周辺や道路沿いでの目撃、錯誤捕獲を含む捕獲事例などが報告されている。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/research/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/research/${SLUG}`,
    type: "article",
    publishedTime: "2026-08-23",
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
  datePublished: "2026-08-23",
  dateModified: "2026-10-31",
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
      "title": "2026年8月22日 青森県十和田市 十和田宇樽部の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5KZHZ3Rkh3Mm9ENzhCMDROcTY2SVByTlE0MFU0YmVLZ19LTTJqV3VIZ1dYRDlhakJzS3NPZGFZMC03dzFRSHlrR0t6U0tvbm5UMHJTTUMyWVY?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 青森県十和田市 十和田湖畔の出没情報",
      "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxPMzM2aXNuSUlpaXZLSE5xUUFkYWUtVE9TaWVBUEJTRXZDd01Nc01oYndhaWVDWGw2RnRILUVWdUZyT25WSzZIY2pLcXlORkdmLXpxbkRXZmdubHMzQXBiNnQ4TmduOHlUZW41elF4cUVJcy1wQXpVaGxaSmgzM21lVEluTEPSAYoBQVVfeXFMTkxJWU9DUFZxQjlGUW1vLXdwRXc2c3R3MnhuVjRpMTMtRjdEN1VRWGZxbFBHRjZ6ZnpqMndrOHZlNmlRbG54a29CNHF3WlRnakJETG5HTnY4WUNSOHExSHpjNldHWngxQVFubkl1RjNlNlVzYUtIWkk1RXhyQnZBNDZYRDlUNFp4dHdn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 青森県十和田市 瞰湖台展望台付近の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9QMzhkcnliVzR2ZmtxVHFWWERjTDVBU2NGeWxwOTJPVmFfenJMd0Z6TndXSTJDZTE0SHpCZHZxVHRxdlNHX1JyOHRvWEExUUtLYm5uSVFaWFc?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 青森県青森市の出没情報",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9lSWhIRjM4VWtFbWd4NWJNZG8yZTBNclkxVjlZSk5QOTFaOW5ZMmRBMGs4ak5JR3Z0dW5iMHpsSzQwTG0wYjNnbFV1Z2tGX2xoWHJZbG1Vejk?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 北海道今金町の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 北海道鶴居村の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 山口県周南市 大字八代の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 鳥取県東伯郡三朝町 西尾の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 北海道増毛町 舎熊の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPZjF1dGFraVEzdmJVU21UaTNfUFpiQTBRTS1xWTZmeFBvZ3VWMjBTTnhDR0xndnJYX091YzE3d2owZ05GTEhyekJxNklUSzBwd2kzVWdJYzdZNVo0N3dxdlBxYVlreUcwMTRPeWdzMDZQN0FLOGk4M0xxYS1mSVViNkFvZUlxNnhxSW41OW4xQmRGd2p5ZGxmRlBOVUbSAaIBQVVfeXFMTUMwWTlIZ2FWRHhKMXY2THJ4UDNMcUVaX0ktbkFSU3kySDZGanlBNUJ4YTROWVFsNnBLOTZMMlNZV19DQlRZeFNWbVk4cnQ3ZTN2SkNmcHNsazNka1h5bTVHUlI1Zm4wdTlWVEtCMnNHd0h4Q3lMZnRnQ0FSZTVGcnowM0JNM08zTkl3LVNVYldwRlZ1WHdxWlJ0UkJLbUlaQVNB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 北海道北竜町 岩村の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOU3Q0WS1TU25FYllTZDhKT2RTLWhST0lIQS1fN3pjcFB3clVYZzAtMGNXOEZRMnBUbzZFZmM3TGxzS095ZUNOWFUyZmVtdEVWRWVERUx2LU9Jek1DQTBodWJkX0kwNTc2d21rQUpRckpLUE02TFlxMTZEM1NXLWdiVndNMjRXckZBTWU5RjZpZ1RMbGYzVUowN0g1UFHSAaIBQVVfeXFMT3AzNnFpRXlUcDJVUUdtcFNxWGpKRHEtUWVhTG9rQ3RHX18xcG9GMW0yeXlaUUpiM2d3Z09Id3lhVzVBRWJCcEdDdzRjYWp0MW8yTTJKRF9VWHY3MHZfTHdaakdlMlJGRXlwWGRUTi1lYmtacVAzQkpWcHFVSkN3N0t0S2pkR1kwTElkYU94WmJYTGgwWVFZUGl3UFFPSG5yOFJn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 北海道弟子屈町 プイラクニの出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNZjNlUnJDZGlWQzc2RDUzaFNOalBZYlZ4LUlBRXR5NzJQSk5NM3dlMUpxZDlnMnJabHNXRlJXbnQxdXJkdjJvc09PaERPSzZHR0JkaklmNnNPajRlM2RGOXNTZ1k2dFNuSjlYdnBBRnpqa3FrVzJydW0yOFppUFM0cGNFTklKVl9vd1FTSDdwWExEMGRpMUNzeGUxUlbSAaIBQVVfeXFMT0J2aE5vWVhITkpEQmRLWElRNWZZazNqQVM3N013OW0xS1RUWjRFVkNqQ1d4cmpHV21iRGN1OFl4U1o5cno0ZEtLNFZEaWdmRlRZdlNxa2JTYmhQUUhRcTBUR2dtZFJNbWRJQUVvMFBuYUtsUFV4V2p5NEdnbFo4aEV5eDMxcDBVVENfYnFFT3NrV3dJaGptclFlRExldmJkQWp3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 青森県弘前市 常盤野字湯段萢1-2付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 岩手県盛岡市 松園三丁目の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 岩手県北上市 和賀町藤根２地割の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxNUGc2ZTJqdUUxNmM5elFyUUxWT2p4NFFqSV9aeWI3UWRlck9aV0tydFFaMDktM2ZtSzFEZGVyLThueEE4R0lPY09iVllNS2hONkF4VlppUWRCYThWWWJOS2VFcVgzLVBNYVZyZmd2b1RuTG05TEhLaEpQMDREMjl2RDRsSXdjU051dlhRU1F3bEJwQnU0RDRYNEx5azJiTTJmUEJyVmRtcDRIX3VPX3dlT3dVS1RQWnkzeHZfd3ZFYjFmZXFWbGJWYUoxWTJOOENVMnNjOGNjbVJ2QXJwY1c2ZVdQSjdGYnZPSVFTWGhUeV9HZ9IBogFBVV95cUxQWlVUbVluUGFkM1dvTDdlQjFOUjNURzZ4MEFfVUU4ZGhyblF3c0ktNHZfUVJCbmRrLURlckFtcUlacW9lX2RmdnU5ZUtjM0FOOXYtRHhodTV1WGl4Z2ZZMk9hU2ViaWI5eDRpaS1pdXlWNVJWdUJRVTAzMGVpTEQ4WU94bWY4a195YmI4VkFJSHY3aDV4Z0tmNHgtc3plZWdZVXc?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 岩手県北上市 二子町上野の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPZWZPZGdZMm1xaFliaVlkcVZ5S3Vud0lSX0FEN2hHWTFsTU1PZVlMYml0cHdiWW93eG9ieGxMaFo0dUZ4YTl3aFFHdHZIc2FkM1ZmeFNoTTlqS2JZWkpPOEt3RUJNNmUwa0wwU1R2ZnN3SHYyOUFNWEFhbDNMaXA1UW1RMS1pcU54alpUSUVNZDZtNUZsQ0ZYRXI4OETSAaIBQVVfeXFMT24zdTV4dU9laDJKNkhjQ2FONnloRmR1U3ZkLTgxOHpNVVc4RU9lbVRYME1nTURRTlBKNE0xQzB5eHFCcDBsd3lZNUcyeEpScHpwTDA5QnlzVXY3TnFyc2U5eUZ4Q2FabHJKbllselNlS05PYnM3VkVtblNuTkRYbm9MZ0tSWVY2WUxIaGJPWjRXeFJmcXNwanJDanh4Y0xEb19B?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 岩手県岩手町 江刈内第１地割の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxONlpIMmxfNWxmZUNZcC1Eb2JtZHZYUTBsSlpsSFZHWFlRcnQ2dkpaYVBxUVN4VEZ0cHhSdUhiNUUwOGdwNzBCbHVJbUJFSE5EZFdmRDdjUHBvRXRQRHZBWUJNeVEtQ1Nmd3VkU0hvcmFuQkxKMlFUV0hQTVY5OFgyeTRLcGppSFdrdmJvYzB4WWFfbHQxd1NyaWhBXzczNmlsVWctVVlFc1RUTjVaSE9PODlNX0oxYVlMZDdYc0ZJblJrLW5GbkpSLXA5bFpvdEJDRml1MFhiQzNnU1V5alR2Zl9Tbk9MbUpNdnRBb2RqRllHUdIBogFBVV95cUxOQmVzeDZydTAxS0FZYjhURHR3ajI0ZnVsMmtkVURxYWF2Q1BGTVUwNHlYVG9WbW5scmRySVdRZ3BXNXA5TEFKbFpWNWxLS0RFSm1xUllZX1Q3Sm1GZXRaU0I0NndJdVh6UFY3T3RjWHRSMTR5a25UQWNia09jOEktanNWQlRpV1lxdmlFS1ZIbjg2NC1SalFYTHBPVWExVWVwSVE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 秋田県秋田市 寺内神屋敷の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOU1E4UTZ6OUE3czFNQVd3MDJGR0dNeW5qU3hyUFFWdlA2N3hFblBHZXpRUFBvNnhYZ3NGV0JhWG5wWDRFbWJxbWhlNXd0UFg4OEJPWldYME5SWEZUWm5HTm9Ia0I5a0ptNFFselZHVDdZX1c2QU02SWZKMlVrNnJ6b1BrZWV1SVNYUVJTcVhSTzhhMUpjSl9Zc1BuaTbSAaIBQVVfeXFMTTJoa1p0VU5Zb2FWS1N3SmJaLTJOY3Z3YTRVbmxDV2llQ3lOSnZOSGFlWDF0My1aSWtscWdjeXcxczZKNzJsR3dTRF9BOW5QLUhWai1PSi1YVGhjdWhpUVhZZXUzYllmMkRhaE5PWTdzT1VCcEMzNURMWFl6UGlIZzFaenNyS3FubnBabzhLTWNvQmc0bHE3SXppTlNYODd5ejRB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 秋田県秋田市 雄和種沢館ケ沢の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOVTFOdVlZSFVlUnN0WUNsRTJYTEhwY05WVmZ1ZzRoby1UX2Rsa285YkVYY2pRWHJQckIyZkJIc3dIME5fdEtIVVFYRHpTNGlFZ3F3Q0E5VEVmTl9CaWdrS0EyM0hlZTJvU0NsWlBZMmtyT1MtaW9YT2Y0Vy12N29uWEIzTV9nQUYtS25pcl9NeGpVak1TaWdiWEhzaXTSAaIBQVVfeXFMUEI5cjhiU2NGWWhDenhaRkUtR2FoejJtdlpJYVZvUHlJU2F2Qmg1NDNuQXB5U1RxdW1XSHI3Si1yeERpdnhNZjJTVU4yQlFRUW9oaVRkcUlCdlU1eWsySkR2OEhlNkJBWEFxRW9nZmJtaHhIdW1sMEJwR3BaNkFSMHFZMzVWQ21XOEZLRGRHSlVoclJrMU1aMHNfajI5eEpnTFpR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 宮城県仙台市泉区の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 宮城県仙台市青葉区の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 宮城県角田市の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 宮城県大衡村の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 福島県本宮市 青田裸山の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxOWEhqR2M1Ni1CTGh3X2RQYzVob2ZKYk9rWHkwZXRMS1BiRzlnWDdhYlJLTjBqMEdadmhETEZ0bEJpVXJPTVo3bU5FUExmdFo4dTJFSFlBLUpQWW11aXNHUDVreXkzNGJlVEVnX1NJbzNLbTRsMTlqTUZyVDFGZEZxNkxpLVd4bkpDcFFaNmdKUDRfaGZIeWQwdTJRVFJxVGRxMW1ndHZqN2U5OHNaNC1NM1BEZnNWR1EyajlIMS0xWmFXUm5JdHRTQnZ2eHhEeVlGM1dGN3hNX19XSUxLS1RaOG9KUE5neFJRQjd2dzZNNkNwZ9IBogFBVV95cUxPZmVuanlIeWdYRmVpczV2Z2JibXBROHB0OUdDS3oyTXB2WEhVSEluOGpJZTZGcGdvdmhNTGd6ZnpBMldNMy02dTByUzFmRTZ1NWZzNFpVMUJOc2JsNURFYS1ndFZJRy1NdVBoLWlNWS1PR1dPdUlPaHJOb0xyMW1BTjZ3VUdEU29oejRrbDFRcE1SUW9STEhCRENwWkxnNzJTWnc?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 福島県本宮市 本宮市青田字裸山の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 福島県北塩原村 桧原剣ケ峯の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQTGVsbzBsZXdfZFNya1JaVEZLaXF4cXJGa09aRF85TlNwN0NKOF9QSEQzLV9wLUJpVXdRRVB0bXFnajhpUjUwWkxOaDgxRVB0U0ppUWF6R29ucFdsUW9Uak02RS11OVpHNS1mVU9admYyZWNwUUhrODVDVm1IX0ExZVVnOEVjMHFJNEowUmszRmJwak52Q0dXWFFJUW3SAaIBQVVfeXFMT0V5a3BRWkxYQnhteWRXUWJ2eU1sdTNpZkhBbFk5S0h6cV8xQk14SnNsVV9JMzdfMmxpdTMxeVFjbks2dkNQallQN1VWYmg1S2RxN3ZGQ2tGLTVsNlBLLVBTbzJDMGlraEwxX25fQlZQRHZCQ1pOQnZ3OUtjRU55cU95Ml8xOEkxX3hVeE1pZkg0Y3R3U2p1WVViSk81TEwtN3VB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 福島県北塩原村 国道わきの出没情報",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxQYXJZQVgzb2ZWR05KU01OWmJtTDI2WWVkOHJ3QjZqVWF0ZHlDY3JCRkVhVFBjQWRZd1FidEJoYlhtbmJ4dDFHQ2xRcVJPR01DZ2Q1dEZIMFA4S2JWdE1qc2lWczVNdFJXWVFxcmY3SUo2TUxhMkhWOUxJaGkzVmQ1NDdVVU9fbldFbVZvMkI5ZUltQ1JK0gGHAUFVX3lxTFBnX184OFpkN0RtRFNmRDE4ZXlxZjc2MG52WG52OEkydV85RWhXSHdiRDJ1WlVVSDM1VEJ1dzVEMkF5bzB5ZWNxUWlIZGw0NHZOOWdXM0RzNjVoS0pKYXhxMUNYdTdCZVQwV3hLX29fSWlIUnluZDcxRkJLR0YtRWZWbGtHOFNkVQ?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 福島県北塩原村の出没情報",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQdWRSbnhIbThFVDhFRjBnYVBKa0hoa2NfX3A5dDBvRlhZRlkyYm13QkROcEhHQzNPdTlEOG5xYUxfQ3dvN3BrclVpeVRzOG04X2N4bHo4VE9tTmVnQllhZnN4cUp6cEhWNlpRYjBUNk1RUVVJRnUzdW5RMGNsQzQxZkV5WkU0VnVHZ3RQVkRR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 群馬県みなかみ町 上牧の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNaEpXYlM5MWhyR194STdjVFVmc2R0MWU4WkFPdWFVZ1FwMlIwNnJpTGwwZTA4Wnk1cEZWNkpRZkM3WXBHSGpVOURham9LSG1rRlY1NVoydkcyZGRaRUV0MnZoc2NsRGtzeHo5WUVWRXBBbkNxZ19QeE5EYmN5R0hoOHlMRXZLekVWNlRKNlVNRGFXWFplMDc4dEtYMlXSAaIBQVVfeXFMT1ZLeGxQOUlxcm5maW54T3JHOThyV3JMY1JxcjlfWWU5N2F0eDktZVY3SnRKZkJCODVFV2Z6VjF6QWZjRUZUSG5XVmJib1lUd04zdzd1QWp5VURMM1RORWVhb0JLVVY5ejZrNTY0SEVFSWRtS2FlM2tBT3hpSEc3VWxfVkJpSUNjeWQ3a0dBVE1tTTJRU3hSWHM3RWYwMU9ia2pR?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 群馬県高山村 中山の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQcXlmcVR1VFg5bXVTOERFRVNnOGtpRWZiNVRSeXIzN1BJZnV2R3oxRkg0RklHX0FZVG1VU2d2Vk9INnMtaG14YmxYNzBGd0RZajFWREd1TlljWmw0MGJCbUttQ1hQbFdSdjFHcHhaMnVEWEFPb2E4OWNQYkk5Z2kyNWdNODdkV1VaOW1UOVI4RFlOc0lOUW14Wmt6QVrSAaIBQVVfeXFMTjZXRzRvRXdMYXc1dF9ZQlEzRk5PYWpVUmxaeWFZWGVqdzlLc29TVC1yLURBTndWUFRxVVpTVVdOSEdxYUtWa3RKV1AwSVFyY2M0aDFuZ184RWNDSVpOV3NqYTgycHpqaHNqcnJUanVGby16OE9sNTlUWkVpaEdIMVk3ZEltTTNyajV0YUNXa3U1UUlpMmFoMFpIYndSbFNwdnpB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 群馬県安中市 松井田町八城の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxPdjdxV2haeFV2T0xhVzRoZlM0NFFpeDUzQ2lhSzZUWnI4UHIyTWNzS3o0S1N4OWVYNGcwSWlSSnM0cDBzcmVDdUt1N3BINU9UenJkU1AxdjlBRFNyVV9GUlFfVXV0VmMxZ1M5R0N3VWs1eFplZ3pPcHkwbzhSNEQ5WXZVUFlPMjBJZWFvZHZnQWNNdTNOZUItQjBwcWFEMjdDY3g2ZGdEVXJKeU9XNkdPUldVd0dpdTVMUi0tbDY4QUI1RVBXUkZ1YndPRGJOWWFQeFdFMTRTNl9LSl9WaVNzX0p1Tl8tRkN3ZmxvNGJrSTdNUdIBogFBVV95cUxOWVcwN3doTEsyRVNnM25sVGpfS2xzS3B0QkxHQ2VtVUZZYUpYS2dzRWVwR3ozZ2lHN2xNdFlCeGg0UjZEN2xnbUlrcTVCMk56LWtuczRWYTFmUTd2Ym1MenRGcnFPSE5FTzdjeFF0eGl3RXJfSGRBZkJYQWNreFhnZDBhNlBDOTgzMU04aGdNOFpFay1rdE43V0pqSmhGYU5Pd3c?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 群馬県高山村の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 群馬県安中市 松井田町八城地内（JR信越線 松井田駅西側）の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 埼玉県秩父市 中津川の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxNLU1tWmdkc0U4dXZKY1puYWVzc2NKa1ZZX1pXV2NXbnBkenZDR1RILVEyUWcwa1RBVzNIUlJTbnZIUDJyeGs2S0FLRmdQYkp3ZmZ2ak5HaE1RRUt3N3JBaGNBbUp1UGd6akdIWUJRdHJlRXp1Mjk5bThBYzl0eWtvdGtGYi1NakVJRnc1LTVuZEdqQ0lOSlRSWVFxb2FyNk1Rdjg5NVEyWWNiVTk4cjdWTnFMRV9qWTBvWEJoUFkwNnRXRDY1ZXZEcXJ1VE5BbHNxVWItYkFGbjdydTQwMnZuTWlQS3FCNFJkNVJQX2ZSN0pYUdIBogFBVV95cUxNa0lzYWxPNHNCSV9KOEhSMEhwT0FFTDZfczl1REJyUDlnXzcxMmtVSUlOVEgwbF9BeGpoQl9NdnhmQlljcldfdEx0LXNxSktHSXYyaVRPcFVtY01NMy1xZEZDaXVRbFdUYTVJRk1wajZ2TEFGc2dhZW1SbzVIeXRiWS1WNmJtdUNpZW40dXJLWUd3WWs1QWZ6SThLNC1rb3FXU0E?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 埼玉県秩父市 秩父市中津川地内（中津川渓流釣り場手前１km付近）の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 埼玉県小鹿野町 小鹿野の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPX3ZPS3BSbjNWaDlsSzlYRWtTV2lkcDNqcGx5TmJhT3Z6MjJOb2JfUHJaeEVFM2JIOS1DRUJoaEl2b0FwRnVXV05VVTVGV2hqNU5JTHgzTUJxejdxc280S19MenFOcWxVV0ZpLXd2SDNZTmQ1RGQtMkxFdzNlUDFNb2hhRXFLc2wwM09TdlFhZ1ljMzAxaHF1Mm13WTPSAaIBQVVfeXFMTmZMdEdvZXIxVHJVTkQ5LXZqYy1Hcl9xWEhCcUk1dTNyRWlpLVdXZWpGaTktZjZhUW5Ta2tpRzJOeWxWT1Njd1JTNlM2aXF0R3I4S0hheTVobGxNcy0xMnhCM1ZxZU1ORHVma28wQ2JkRUc0a3E5MksydlRacVVKaF9HcW9VWnNPVk1HN29ZbUdiVUNuWkJGOXV1MmdfcXRVdGFn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 埼玉県小鹿野町 小鹿野町飯田岩殿沢の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 栃木県那須町 寺子乙の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQQnNVSzJoWWlVSnlESUNFZlpMV0NaX3NyekNpdXVrdTRFa055cXQ2U1RtZzhYb1ZZSXVJLXVoZ3U0d05zYXQyTl96a3hsajEweTZHWnNGOFZUamZLMmtLUzJ2Vnp3OVRnRlJDOHBwNEpicWs2ZDE2d3JuRGVvdjE1UnRFYTQtbTVjUDlHa1VXcnFJVFl6TVl3V0RvUlTSAaIBQVVfeXFMTlpEUDBSM0hGREFRT2RNZ0pIdnVycFhTd1NDV3BhSDdUZ18temtwSmRXalRaZlFxaElBSnF4V1lYbWVsbEZwaE5KZW01NHZLLVJkNWJYWXRpRmxQcVluOURyRUkyb0lvTU82cDhXcl9nMVdyVEVfY29ZMmJEOXlTZlVqYW9wUW55dWhSTHZwYnpub1hieFJkNllGUk4xN0NVdll3?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 栃木県那須町の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 神奈川県厚木市 七沢の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOMXVLSVNZT2UwcS1mMDBzWXBRWlpSc25TMzJ0ZkpQSDhvYTczQlFJZVA2dzNqNlBZd052S2dTdFoyN0lRQnZBdVVlR1hrRnc1cnFxY0s0WUdqMDJVQlFiVzI1MV9Sal9td3NibXF2N0ttcEV5aG1Xcm5YLWRhZDZwOVNjMlRJdlhvWWw1bjg2ajYwa2RRa0gzQzJxcGLSAaIBQVVfeXFMTzJKSDNGS1BnSmRHV3ZwQllEWmJjUE9DVzUyWlpicU1wU3RKMG5PX3FvRERYWERGX2hUYlo3QXUzTzBieTR3NmdySTdfUWxleElaazZOODMwRndmVzNBN3hJWWhUYzM1UUxfQjNMNDVQVkt4Ym1MdXlXVXpoY1Q1SXY5aFRSZkt0clZ2S25jQlo5WmdHNV9ZY2I2OXZTVHBoRDVn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 富山県富山市 婦中町上吉川の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxOODFjMkFHbm5hZUdYZy1VZDdBcjBUWHI0WklXQW9TdmRJUXlTQVg3WHdFUDA5NVlpc0RmQW40X0Z1RmZuMjhJVkxnNmRMbXAyZnI3R1N3SEt4LTNzTk9jQldhTnRLOE9LcWJIQTFWVXlvaG1ZR21xbWtiRWg3aUJ1a0NSRzRzTEVHckR0c1U1ZmlBSHRQN0lCWHVvbFpXNnhzSDVfVlhZRXVEeDRfemJTb01jNEJEdGYzaUwwWi1nOTRQSm5hTFRNN3lPaVh5LWpzTk5ZdHVqeGdPRWs3VWtpdVZwdHAzSU9TaHliUnhoOW9jQdIBogFBVV95cUxQcFRwQnIwUDZvNDE3ZUVuRlhqU2wwSHhPSThvX0trcVdXT3dMbmg0LUdtWHRJbFJPWVZ6eWhnUU42c1ZaUlRSMm5VZVlaT2ZQUEtKZ0JsS1NjaFRyc3Y4NXlYNERvU21zR3djSnkwM1ZncjB5TFB6R0VNcTFaUWpLZnFQSXEyZTcxQWFyT0hxQ1BOdVRwTU84T2pacV92S1B1UlE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 石川県津幡町 上大田の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQRktUcWZTV0FwTUpPYzJvRjEyU3Y2WU5BNnVjVk14THIwVmxBMG5wb3pLc1hjN0xlUXBpbWdMc21GcjBjdldzeC0yU25weGI2anR6a3BKbzR0Nlk2cFJUX2l4a3ZmRWtxSzJGV0htTVhBMnM2LVFhNmYtNGVOWDlTdDEyS0NyVDlzQ0FFRDYtTU9QYVJTaXJQc2Y5bU_SAaIBQVVfeXFMT3lkcEdBWlJwOFJvVWhhZ04zU1ZBdDVnMWFCOGxDMVU2SW9faUVwMnk4ZjVNQ01ZY2NRTUdkaWU4VzVUVWY3bUNsWVpzMFlQWndxeXpSa1FwbUh1ZmxXNlc1U0s2YWUyZVREY3VSNEVPRTBUMkZxTFd5S1hfU3g4a0VmNzNoMmVJMGo4aWM4V3hZZUVuV0VyaDBlVWhXdFBEdzNn?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 福井県高浜町 神野浦の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 福井県福井市 引目町の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 山梨県富士河口湖町 船津の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 長野県大桑村の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 長野県安曇野市の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 岐阜県下呂市 金山町田島の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 静岡県静岡市葵区 渡の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 三重県尾鷲市 尾鷲市大字南浦（山林）の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 三重県尾鷲市 尾鷲南インター付近の出没情報",
      "url": ""
    },
    {
      "title": "2026年8月22日 京都府舞鶴市 引土の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxNdkRHalFiemR1blMtY1MzV2VHYzJhSUU2M0dmeXV6SVdTaEpLR0RxOHNTRnJyX1Q2TVdjWndXbFFaQzVkVFdHSHVDMnhmWWZTWmNQX3gyakRVa21pcTcteEplZGJ6Wk1PMzd4VXNrSG9zME9ZRFNDYlJFd1RDQ2s0QzZvcDZCZXVCenVFektjZkFiVU5zRmV6QnhubUtTaml6a1pLektTb0t3MnYyWTZkVzJaMm56YjU1S1JZR0phdE4yYS1uUGR1Ukg0MGFPYkJyTWJad21Yai0wcWs5MTg3MHM5OThDZkpha2p0R2IzbG1pZ9IBogFBVV95cUxObEg0TWFEQnE2dEw4OVBBYXlWbFB3Y2poVkFPdFY1Vk5EZDJmWEtPaHEwQW1Xd0ptQW9qSERrUUVVM2hxOGRXTng3SzNieVVkd1hpMVpwcHItNEp6TnpwQmhodE1qQVRnNVRqVHNkaFd4OFVvckJycDNRTjM4TlZhaV9Gc28wOFJOelB0eEMxcXQ4Z2w4cENLU1JUTnZSMDVXZ2c?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 和歌山県有田川町 上湯川の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxQUTdDVVM1bGFtMTdTOUk4TGpuR3R1NFhtMjdMSUJ0TTV1cTdja3kya1dPWHhoekF4RFQyX1JfQ2lYaGFTUzRnQjY2NC11SFlvN3piMHpoMEFOUDk3SzRDcHdYeXNTYmx0b0tRdlZSRHpIazJNVXJBT0JmZlFySE9NeDRZX01VemRyTlRvQ2FKTTQxUEI2Ujh4c1lDUVdITmFZcGFObmpCcUdJRzdkS1pJZHhuUU1jamFXZjQ5MjJOZXQtbUJwT0xMMzZUTExsaWRZRVVlYkpDSm9OQlRJYjNxNmtFTmgzWm16blFxMWlPc1RCQdIBogFBVV95cUxONEQ4UUJHRHpmay1sYVlpcEZVck8tZTl5TG9UWEdiMDIzbVRGc3pDNVgydWFsSjZuRWEzMTdIbk53TWZRb0NNSmM5OGs2c0thcXVhVXFzeDFWQUVaSTFBeFV3eEhvRmFaNTQyM3kwZkg5T2xBSnlFb1VsZUR6UjhXTDZPQVB6bVRPNlE3U2swSF83UElYWktfejM2d2dnSjdjOUE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 兵庫県神戸市 灘区箕岡通４丁目の出没情報",
      "url": "https://news.google.com/rss/articles/CBMi8gFBVV95cUxQNmVfa2tLVllSNWxaVkQ1bF8wd002Tzl3NHdnZ1BSSG93Mmg2WWNjc0dmLW1IYTU3QmZRbjgzY1VrZHpka1ZFbUNlelZXa2R1cGFyVGZ4RXloYjRjRFN4ekJETW53dzJZSnFHcEZGRDd5aXZNd203Z19yUjZmaEUybGQtWmxqWlZ5Sm9OeW42SkU1NHB1SGdyQ1pPZWRtWGhUSzUtZHZQdG5iamVVbnRfLWttQkhhVlJ2LW93cU4tN2UtRWhselBzU1RoX3ZGLVV1LXFyeUdFNG9XWlEyM2tOUGpaVWVVckdENEZzdVZlY01XUdIBogFBVV95cUxPSG9TaUgzenJUUkdMOHowNVY1S0RYeGlfOFRvZ3hDbHFjWS1NbzdscGl4cEE5NHVYbFItSkhUUFU3Q091Rkt5QWUwXzE2Zm9fTmpsb3BzSnJUMkRCejctSHdJOXBYQ05hM0dWSkVLZmt6R3pYcVFuU21fQ2VjZjlGemtzQlNZT3BIemNoaVN6aFZ6RGZBd3VTMHVYc0RiTDM1dEE?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 兵庫県神戸市灘区 箕岡通４丁目の出没情報",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQaDRvQUtwLUxhUGZGX1lMeVI3b1JTMWEyLURsOVR5U3hEcmR2Y0M4ekhMQ2w4SWlPYU1Mb0ptcFo0VW9HcjhKR3NwMUlROVJIZjlGVGlaaDhmbTY5Znk0WjFPUDhFZFF4VF9pajZLMnhDelhNWUxocGFSMFh6YnRYSmk1TVdiRnhvSGF3NXhqeHhXejlCOVdpZ1VtaWrSAaIBQVVfeXFMT0hvU2lIM3pyVFJHTDh6MDVWNUtEWHhpXzhUb2d4Q2xxY1ktTW83bHBpeHBBOTR1WGxSLUpIVFBVN0NPdUZLeUFlMF8xNmZvX05qbG9wc0pyVDJEQno3LUh3STlwWENOYTNHVkpFS2Zrekd6WHFRblNtX0NlY2Y5Rnprc0JTWU9wSHpjaGlTemhWekRmQXd1UzB1WHNEYkwzNXRB?oc=5",
      "site": "報道"
    },
    {
      "title": "2026年8月22日 鳥取県東伯郡三朝町 湯谷の出没情報",
      "url": ""
    }
  ];

const CHART_DATA: { pref: string; count: number }[] = [{"pref":"青森県","count":15},{"pref":"北海道","count":14},{"pref":"福島県","count":7},{"pref":"群馬県","count":6},{"pref":"埼玉県","count":4},{"pref":"岩手県","count":4},{"pref":"宮城県","count":4},{"pref":"三重県","count":2},{"pref":"栃木県","count":2},{"pref":"鳥取県","count":2},{"pref":"福井県","count":2},{"pref":"長野県","count":2},{"pref":"秋田県","count":2},{"pref":"兵庫県","count":2},{"pref":"富山県","count":1},{"pref":"山梨県","count":1},{"pref":"静岡県","count":1},{"pref":"山口県","count":1},{"pref":"岐阜県","count":1},{"pref":"神奈川県","count":1},{"pref":"京都府","count":1},{"pref":"和歌山県","count":1},{"pref":"石川県","count":1}];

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
        <span>対象期間: 2026年8月22日</span>
        <span>·</span>
        <span>公開: 2026-08-23</span>
        <span>·</span>
        <Link href="/research" className="text-emerald-700 underline">
          研究・知見トップへ
        </Link>
      </div>

      <ResearchPrefChart
        data={CHART_DATA}
        total={77}
        periodLabel={"2026年8月22日"}
      />

      <h2>総件数および地域別分布の概況</h2>
      <p>2026年8月22日に記録されたクマ関連事案の総件数は77件である。報告件数を都道府県別に見ると、青森県が15件と最も多く、次いで北海道が14件、福島県が7件、群馬県が6件となった。さらに埼玉県、岩手県、宮城県がそれぞれ4件、三重県、栃木県、鳥取県がそれぞれ2件記録されている。本日の傾向として、北日本から東日本の各県において広範な出没が継続しているほか、西日本を含む各地でも目撃や痕跡の確認、錯誤捕獲などの事象が確認された。</p>
      <div className="not-prose my-4 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-700">
            <tr>
              <th className="px-3 py-2">都道府県</th>
              <th className="px-3 py-2">報告件数</th>
              <th className="px-3 py-2">主な出没地域・特記確認事項</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            <tr><td className="px-3 py-2 text-xs">青森県</td><td className="px-3 py-2 text-xs">15件</td><td className="px-3 py-2 text-xs">十和田市、青森市、弘前市（負傷事案の報道あり）</td></tr>
            <tr><td className="px-3 py-2 text-xs">北海道</td><td className="px-3 py-2 text-xs">14件</td><td className="px-3 py-2 text-xs">今金町、鶴居村、増毛町、北竜町、弟子屈町（捕獲等）</td></tr>
            <tr><td className="px-3 py-2 text-xs">福島県</td><td className="px-3 py-2 text-xs">7件</td><td className="px-3 py-2 text-xs">本宮市、北塩原村（国道わき目撃等）</td></tr>
            <tr><td className="px-3 py-2 text-xs">群馬県</td><td className="px-3 py-2 text-xs">6件</td><td className="px-3 py-2 text-xs">みなかみ町、高山村、安中市（駅西側等）</td></tr>
            <tr><td className="px-3 py-2 text-xs">埼玉県</td><td className="px-3 py-2 text-xs">4件</td><td className="px-3 py-2 text-xs">秩父市、小鹿野町（観光客・住民による目撃）</td></tr>
            <tr><td className="px-3 py-2 text-xs">岩手県</td><td className="px-3 py-2 text-xs">4件</td><td className="px-3 py-2 text-xs">盛岡市、北上市、岩手町（公園付近等）</td></tr>
            <tr><td className="px-3 py-2 text-xs">宮城県</td><td className="px-3 py-2 text-xs">4件</td><td className="px-3 py-2 text-xs">仙台市泉区、仙台市青葉区、角田市、大衡村</td></tr>
            <tr><td className="px-3 py-2 text-xs">三重県</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">尾鷲市（山林、インターチェンジ付近）</td></tr>
            <tr><td className="px-3 py-2 text-xs">栃木県</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">那須町（寺子乙等）</td></tr>
            <tr><td className="px-3 py-2 text-xs">鳥取県</td><td className="px-3 py-2 text-xs">2件</td><td className="px-3 py-2 text-xs">三朝町（目撃、死体発見）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>重大事案および捕獲等の対応状況</h2>
      <p>本報告期間中、人身被害に関する事案として青森県十和田市の十和田湖畔で外国人男性がクマにかまれ負傷したと、複数の報道で伝えられた（※1・2・3）。青森県の発表によると、発生は8月22日午前10時頃、場所は十和田市奥瀬の十和田湖畔宇樽部地内の瞰湖台展望台付近で、県外在住の外国人男性観光客が右腕をかまれた。青森市を所在地とする記録（※4）も外国人観光客が襲われ搬送されたという内容で、同じ事案を伝えた報道とみられる。</p>
      <p>捕獲および死亡個体の確認状況としては、北海道今金町において捕獲が記録されたほか（※5）、北海道鶴居村字幌呂原野南4線30-4付近ではヒグマと思われる足跡等を発見したことを受けて箱わなが設置された（※6）。また、山口県周南市大字八代では、イノシシ用箱わなにクマが錯誤捕獲された事例が記録されている（※7）。鳥取県東伯郡三朝町西尾においては、クマの死体が発見された事案が報告されている（※8）。</p>
      <h2>地域別の出没傾向と空間的特徴</h2>
      <h3>北海道地方</h3>
      <p>北海道では14件の事案が確認された。今金町での捕獲事案（※5）や鶴居村での足跡等発見に伴う箱わな設置事案（※6）のほか、増毛町舎熊での出没（※9）、北竜町岩村での出没痕跡の確認（※10）、弟子屈町プイラクニでの出没（※11）が記録されている。道内の広範囲にわたり出没や痕跡の確認が相次いでおり、個体の活動痕跡に対する対応が行われている。</p>
      <h3>東北地方</h3>
      <p>最多の15件が記録された青森県では、十和田市および青森市における前述の人身被害報道（※1・2・3・4）に加え、弘前市常盤野字湯段萢1-2付近の岩木青少年スポーツセンター敷地内において、09時15分に常盤野農村公園方向（西方向）へ逃走する体長50センチ程度のコグマ1頭が目撃された（※12）。</p>
      <p>岩手県では4件が記録されており、盛岡市松園三丁目のひまわり幼児公園付近において成獣1頭の目撃（移動方向不明）があった（※13）。さらに北上市和賀町藤根2地割（※14）、北上市二子町上野（※15）、岩手町江刈内第1地割（※16）でもそれぞれ出没が記録されている。秋田県では秋田市寺内神屋敷（※17）および秋田市雄和種沢館ケ沢（※18）において出没が報告された。宮城県では仙台市泉区（※19）、仙台市青葉区（※20）、角田市（※21）、大衡村（※22）の計4件が確認されている。</p>
      <p>福島県では7件が記録された。本宮市青田裸山においてクマの出没が報じられたほか（※23）、本宮市青田字裸山の市道上において体長1メートルのクマ1頭が目撃され、その後南方方向の山林に立ち去った事象が記録されている（※24）。また、北塩原村桧原剣ケ峯での出没（※25）や、同村の国道わきにたたずむクマの目撃が複数報告されている（※26・27）。</p>
      <h3>関東地方</h3>
      <p>群馬県では6件の事案があり、みなかみ町上牧（※28）、高山村中山（※29）、安中市松井田町八城（※30）で出没が記録された。また、高山村において山から川の方へ向かう小熊が目撃された事例（※31）や、安中市松井田町八城地内のJR信越線松井田駅西側において成獣のクマ1頭が目撃された事例（※32）がある。</p>
      <p>埼玉県では4件が記録された。秩父市中津川での出没（※33）および同所の中津川渓流釣り場手前1km付近における観光客による目撃（※34）、小鹿野町小鹿野での出没（※35）および同町飯田岩殿沢における地元住民による目撃（※36）が確認されている。栃木県では那須町寺子乙での出没（※37）や那須町での情報（※38）が記録され、神奈川県厚木市七沢でもクマ出没の可能性が報告されている（※39）。</p>
      <h3>中部地方</h3>
      <p>中部地方では日本海側から内陸部にかけて報告が点在した。富山県富山市婦中町上吉川（※40）や石川県津幡町上大田（※41）において出没の可能性が報じられた。福井県では高浜町神野浦において16時30分に1頭の目撃（※42）、福井市引目町において22時20分に成獣1頭の目撃（※43）が記録された。山梨県富士河口湖町船津では、道を横切って森へ入っていく個体が目撃されている（※44）。長野県では大桑村の里地において07時00分頃に成獣1頭の目撃（※45）、安曇野市の林内において17時30分頃に登山者により北から南へ道路を横断する成獣1頭の目撃（※46）が確認された。岐阜県下呂市金山町田島では、国・県・市道において2時から3時に出没が記録され（※47）、静岡県静岡市葵区渡でも事案が記録されている（※48）。</p>
      <h3>近畿・中国地方</h3>
      <p>近畿地方では、三重県尾鷲市大字南浦の山林における目視等（※49）、同市尾鷲南インター付近での記録（※50）がある。京都府舞鶴市引土で出没が報告されたほか（※51）、和歌山県有田川町上湯川でも出没が確認された（※52）。兵庫県神戸市灘区箕岡通4丁目においては、クマ出没の可能性が複数回報告されている（※53・54）。</p>
      <p>中国地方では、鳥取県東伯郡三朝町湯谷で目撃（※55）、同町西尾で死体発見（※8）が記録された。山口県周南市大字八代では前述のとおりイノシシ用箱わなへの錯誤捕獲が発生している（※7）。</p>
      <h2>リスク評価</h2>
      <p>本日のデータからは、以下の観点において空間的・行動的なリスクが示唆される。</p>
      <ul>
        <li>人口圏および利用空間への接近: 盛岡市の公園付近（※13）、弘前市のスポーツセンター敷地内（※12）、安中市の駅西側（※32）など、住民や利用者が頻繁に行き交う施設や交通結節点の近傍において目撃が相次いでいる。</li>
        <li>道路横断および線形インフラ周辺での出没: 福島県北塩原村の国道わき（※26・27）、本宮市の市道上（※24）、長野県安曇野市の道路横断（※46）、山梨県富士河口湖町の道路横断（※44）、岐阜県下呂市の道路上（※47）、三重県尾鷲市のインターチェンジ付近（※50）など、道路インフラに近接した空間での確認が顕著である。</li>
        <li>幼獣・成獣の動態と人身接触の危険: 弘前市（※12）や群馬県高山村（※31）でコグマが目撃されている一方、成獣の活動も各地で確認されている。また青森県十和田市では負傷を伴う事案が報じられており（※1・2・3・4）、人間活動圏とクマの行動圏が近接する局面での接触リスクが顕在化している。</li>
        <li>捕獲および誘因構造: 山口県周南市ではイノシシ用わなへの錯誤捕獲が発生しており（※7）、他の獣種を対象とした捕獲用具への接近リスクや、錯誤捕獲個体への対応における安全確保が求められる状況がうかがえる。</li>
      </ul>

      <p className="text-sm text-stone-500">2026 年 10 月 31 日 改訂：同じ出没の重複を束ね、その後に集まった記録も含めて、本文を作り直しました。件数は公開時と異なることがあります。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：青森県の人身被害を別々の複数の事案のように書いていた箇所を、県の発表に基づき十和田湖畔での1件として書き改めました。</p>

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
          <dd>2026年8月22日</dd>
          <dt className="text-stone-500">公開日</dt>
          <dd>2026-08-23</dd>
          <dt className="text-stone-500">最終更新</dt>
          <dd>2026-10-31</dd>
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
