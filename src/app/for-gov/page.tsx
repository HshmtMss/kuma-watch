import "./for-gov.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, ChevronLeft, Factory, Landmark, Sprout, Tent } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import LegalLinks from "@/components/LegalLinks";
import ReportViewer from "./ReportViewer";
import {
  EXHIBITIONS,
  exhibitionStatus,
  formatExhibitionDates,
} from "@/data/exhibitions";
import { jstToday } from "@/lib/jst-date";
import { verifiedPlanMunis } from "@/lib/damage-plans";
import { isDamagePlanReleased } from "@/lib/damage-plan-flag";

const SITE_URL = "https://kuma-watch.jp";
const LAB_URL = "https://www.research-coordinate.co.jp/animal#wildlife";
const COMPANY_URL = "https://www.research-coordinate.co.jp";
const META_DESC =
  "クマ・野生動物のお困りごとを、まずはご相談ください。獣医師と、データ分析・システム開発のチームが、出没傾向の分析から仕組みづくり、対策の実行まで伴走します。自治体・企業・団体の方へ。";

// 展示会などで配るリーフレットの表面 (野生動物対策のデータサイエンス)。裏面 (広告掲載) は
// /for-vendors/leaflet.pdf。文言・数字を変えたらページとリーフレットの両方を直す。
const LEAFLET_PDF = "/for-gov/leaflet.pdf";

export const metadata: Metadata = {
  title: "野生動物対策のデータサイエンス｜法人・自治体の方へ",
  description: META_DESC,
  alternates: { canonical: `${SITE_URL}/for-gov` },
  openGraph: {
    title: "野生動物対策のデータサイエンス｜くまウォッチ",
    description: META_DESC,
    url: `${SITE_URL}/for-gov`,
    type: "website",
    images: [{ url: `${SITE_URL}/lp/og.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "野生動物対策のデータサイエンス｜くまウォッチ",
    description: META_DESC,
    images: [`${SITE_URL}/lp/og.jpg`],
  },
};

// 日本語の見出し・短文は .fg の keep-all で文節の途中では折らず、｜の位置 (<wbr>) だけで
// 折り返す。文言を変えるときは区切りも一緒に見直す。
function Wbr({ text }: { text: string }) {
  const parts = text.split("｜");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <wbr />}
        </span>
      ))}
    </>
  );
}

// 立場ごとの具体例。1 行を短く (おおむね 20 字前後) して、文字の塊にしない。
const TROUBLES: { icon: ReactNode; who: string; items: string[] }[] = [
  {
    icon: <Landmark aria-hidden />,
    who: "自治体",
    items: [
      "出没が増え、｜何から手をつければ｜よいか分からない",
      "対策予算の｜優先順位を決めたい",
      "住民への注意喚起が｜届いているか不安",
      "出没直後の｜対応ルールを整えたい",
      "住民説明会で｜何を伝えればよいか",
    ],
  },
  {
    icon: <Tent aria-hidden />,
    who: "観光・レジャー施設",
    items: [
      "出没時に｜営業するかの｜判断基準がない",
      "キャンプ場・登山道の｜見回りや看板を｜どうするか",
      "お客様・スタッフへの｜注意の伝え方",
      "ゴミや食べ物の｜管理を見直したい",
    ],
  },
  {
    icon: <Factory aria-hidden />,
    who: "企業",
    items: [
      "山間部の現場・巡視で｜従業員を守りたい",
      "作業の中止・再開の｜ルールを作りたい",
      "工場・倉庫の敷地に｜出没した",
      "従業員向けの｜安全研修をしたい",
    ],
  },
  {
    icon: <Sprout aria-hidden />,
    who: "農林業・地域団体",
    items: [
      "果樹や作物の｜被害を減らしたい",
      "電気柵の張り方や｜効果を見直したい",
      "放置された柿・栗を｜どうするか",
      "集落ぐるみで｜取り組む進め方",
    ],
  },
];

// 支援の流れ。番号は実際の順番だが、どの段階からでも受ける (見出し下の一文で伝える)。
// optional の段 (専門家の紹介) は必須ではないので、枠を点線にして「必要に応じて」を添える。
const STEPS: { title: string; body: string; optional?: boolean }[] = [
  {
    title: "データを分析",
    body: "出没データを｜場所・季節・｜誘引物などで｜分析し、｜出没傾向とリスクを｜見える化します。",
  },
  {
    title: "対策を立てる",
    body: "刈り払い、｜電気柵、｜誘引物の管理、｜出没直後の｜対応ルールまで、｜何を・どこに・｜いつ行うかを｜ご提案します。",
  },
  {
    title: "仕組みをつくる",
    body: "出没情報の地図・｜通知・｜定期レポートなど、｜対策を続けるための｜システムを｜つくります。",
  },
  {
    title: "実行に伴走",
    body: "獣医師・研究者・｜捕獲の担い手などの｜専門家の紹介、｜研修や｜住民説明会まで、｜対策が根づくまで｜ご一緒します。",
  },
];

// 分析例の数字はレポート (2026 年 7 月 26 日時点・78,029 件) の値そのまま。
// 今のデータで更新しない (レポート本文とずれるため)。
const FINDINGS = [
  {
    value: "23",
    unit: "%",
    text: "1 年の出没のうち、｜10 月に集中する割合",
    act: "→ 対策は｜ 9 月までに前倒し",
  },
  {
    value: "2.28",
    unit: "倍",
    text: "森と人里が｜入り混じる地帯の｜出没率",
    act: "→ 刈り払いは｜境界に集中",
  },
  {
    value: "2.61",
    unit: "倍",
    text: "出没から 7 日以内に、｜同じ場所で｜また出る率",
    act: "→ 7 日間の｜立入制限",
  },
];

const FAQ = [
  {
    q: "相談するだけでも｜大丈夫ですか？",
    a: "はい。｜何に困っているのかを｜整理したい、｜という段階から｜ご相談いただけます。",
  },
  {
    q: "分析だけ、｜といった依頼も｜できますか？",
    a: "はい。｜ご相談の内容に合わせて、｜どの段階からでも｜お手伝いします。",
  },
  {
    q: "費用は｜どのくらいですか？",
    a: "ご相談の内容と範囲を｜伺ったうえで、｜お見積りをお出しします。",
  },
  {
    q: "クマ以外の｜野生動物も対象ですか？",
    a: "はい。｜シカ・イノシシ・サルなど、｜野生動物のお困りごと全般を｜承ります。",
  },
  {
    q: "どの地域でも｜対応できますか？",
    a: "全国に対応します。",
  },
];

// 展示会欄の「出展予定/出展中/出展実績」を日付で切り替えるため、1 時間ごとに作り直す。
export const revalidate = 3600;

export default function ForGovPage() {
  const today = jstToday();
  return (
    <div className="fg" lang="ja">
      {/* 一般向けの共通ヘッダーは使わず、このページ専用のバーにする。
          名乗りを「野生動物対策のデータサイエンス」1 つにして、くまウォッチの名乗りと重ねないため。 */}
      <header className="bar">
        <div className="wrap">
          {/* くまウォッチから来た人がすぐ戻れるよう、パンくずの形で左上に置く。 */}
          <div className="crumb">
            <Link href="/" className="home">
              <ChevronLeft size={16} aria-hidden />
              くまウォッチ
            </Link>
            <span className="sep" aria-hidden>
              /
            </span>
            <a className="name" href="#top">
              野生動物対策のデータサイエンス
            </a>
          </div>
          <nav aria-label="ページ内">
            <Link className="t" href="/for-gov/wildlife">
              市町村別の計画
            </Link>
            <a className="t" href="#support">
              支援の流れ
            </a>
            <a className="t" href="#sample">
              分析例
            </a>
            <a className="t" href="#faq">
              よくあるご質問
            </a>
            <a className="btn sm" href="#contact">
              相談する
            </a>
          </nav>
        </div>
      </header>

      <div className="hero" id="top">
        <div className="map" aria-hidden />
        <div className="wrap">
          <div className="body">
            <p className="who">自治体・企業・団体の方へ　野生動物対策のご提案</p>
            <h1>
              クマ・野生動物の
              <wbr />
              <em>お困りごと</em>、<wbr />
              ご相談ください。
            </h1>
            <p className="lead">
              <Wbr text="獣医師と、｜データ分析・システム開発の｜チームが、｜分析から対策の実行まで｜伴走します。" />
            </p>
            <p className="animals">クマ・シカ・イノシシ・サル など</p>
            <div className="actions">
              <a className="btn" href="#contact">
                相談する →
              </a>
              <a className="dl" href={LEAFLET_PDF} download>
                リーフレット（PDF）
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="wrap">
        {/* 市町村別「野生動物の被害と対策計画」(/for-gov/wildlife) への入り口。
            担当者がまず自分の市町村を見られるよう、ページの最初の節に置く。 */}
        {isDamagePlanReleased() && (
          <section id="plans">
            <div className="head">
              <p className="label">市町村別の分析</p>
              <h2>
                <Wbr text="市町村別の｜野生動物被害の｜無料分析" />
              </h2>
              <p>
                <Wbr text={`各市町村の｜鳥獣被害防止計画に沿って、｜既存のデータを合わせた｜無料の分析を｜${verifiedPlanMunis().length}市町村分｜公開しています。｜連携いただければ、｜より詳しい｜地域特化型分析が｜できます。`} />
              </p>
            </div>
            <div>
              <Link className="btn" href="/for-gov/wildlife">
                市町村を選ぶ →
              </Link>
            </div>
          </section>
        )}
        <section id="troubles">
          <div className="head">
            <p className="label">こんなとき</p>
            <h2>
              <Wbr text="こんな｜お困りごとは｜ありませんか？" />
            </h2>
          </div>
          <div className="troubles">
            {TROUBLES.map((t) => (
              <div key={t.who} className="card">
                <div className="top">
                  <span className="icon">{t.icon}</span>
                  <b>{t.who}</b>
                </div>
                <ul>
                  {t.items.map((it) => (
                    <li key={it}>
                      <Check aria-hidden />
                      <span>
                        <Wbr text={it} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="support">
          <div className="head">
            <p className="label">支援の流れ</p>
            <h2>
              <Wbr text="分析から実行まで、｜一緒に進めます" />
            </h2>
            <p>
              <Wbr text="ご相談の内容に合わせて、｜どの段階からでも｜お手伝いします。" />
            </p>
          </div>
          <ol className="steps">
            {STEPS.map((s) => (
              <li
                key={s.title}
                className={s.optional ? "card optional" : "card"}
              >
                <h3>
                  {s.title}
                  {s.optional && <span className="opt">必要に応じて</span>}
                </h3>
                <p>
                  <Wbr text={s.body} />
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="sample">
          <div className="head">
            <p className="label">データ分析</p>
            <h2>分析例</h2>
            <p>
              <Wbr text="全国の出没データ｜（78,029 件・｜2026 年 7 月 26 日時点）で｜作成した例です。" />
            </p>
          </div>
          <div className="stack">
            <div className="finds">
              {FINDINGS.map((f) => (
                <div key={f.value} className="card">
                  <span className="v">
                    {f.value}
                    <small>{f.unit}</small>
                  </span>
                  <p>
                    <Wbr text={f.text} />
                  </p>
                  <span className="act">
                    <Wbr text={f.act} />
                  </span>
                </div>
              ))}
            </div>
            <ReportViewer />
            <p className="note">
              <Wbr text="実際のご相談では、｜地域に絞って分析します。" />
            </p>
          </div>
        </section>

        <section id="faq">
          <div className="head">
            <p className="label">よくあるご質問</p>
            <h2>ご相談の前に</h2>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>
                  <span>
                    <Wbr text={f.q} />
                  </span>
                </summary>
                <p>
                  <Wbr text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 展示会 — 地図の小さな案内 (ExhibitionNotice) の行き先。予定/開催中と
            実績を日付で自動に分ける (revalidate で日をまたいで更新)。 */}
        <section id="exhibitions">
          <div className="head">
            <p className="label">展示会</p>
            <h2>
              <Wbr text="展示会でも｜ご相談を承ります" />
            </h2>
          </div>
          <div className="expo">
            {(["upcoming", "past"] as const).map((group) => {
              const list = EXHIBITIONS.filter((e) =>
                group === "past"
                  ? exhibitionStatus(e, today) === "past"
                  : exhibitionStatus(e, today) !== "past",
              ).sort((a, b) =>
                group === "past"
                  ? a.start < b.start ? 1 : -1
                  : a.start < b.start ? -1 : 1,
              );
              if (list.length === 0) return null;
              return (
                <div key={group} className="expo">
                  <p className="group">
                    {group === "past" ? "出展実績" : "出展予定"}
                  </p>
                  {list.map((e) => {
                    const status = exhibitionStatus(e, today);
                    return (
                      <div key={e.id} className="card">
                        {status === "ongoing" && <span className="tag">出展中</span>}
                        <b>{e.name}</b>
                        <span className="when">
                          {formatExhibitionDates(e)}・{e.venue}
                          {e.area && `（${e.area}）`}
                          {e.booth
                            ? `・小間 ${e.booth}`
                            : status !== "past" && "・小間番号は決まり次第お知らせします"}
                        </span>
                        <a href={e.url} target="_blank" rel="noopener noreferrer">
                          詳しく見る ↗
                        </a>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <div className="contact" id="contact">
        <div className="wrap">
          <div className="head">
            <p className="label">ご相談</p>
            <h2>
              <Wbr text="まずは、｜お困りのことを｜お聞かせください。" />
            </h2>
          </div>
          <ContactForm kind="gov" />
        </div>
      </div>

      {/* 運営元への導線はここ 1 か所にまとめる (ラボ = 誰がやるか、会社 = 運営法人)。 */}
      <div className="wrap">
        <section id="operator">
          <div className="head">
            <p className="label">運営</p>
          </div>
          <div className="org card">
            <Image
              src="/labs/vet-eng-lab.jpeg"
              alt="獣医工学ラボ ロゴ"
              width={480}
              height={267}
            />
            <div className="txt">
              <b>獣医工学ラボ</b>
              <p>
                <Wbr text="リサーチコーディネート株式会社の、｜獣医師中心のチームです。｜獣医師開発のクマ警戒レベルマップ｜「くまウォッチ」を｜開発・運営しています。" />
              </p>
              <p className="addr">
                〒160-0022 東京都新宿区新宿2-12-13-2F
                <br />
                contact@research-coordinate.co.jp
              </p>
              <div className="links">
                <a href={LAB_URL} target="_blank" rel="noopener noreferrer">
                  獣医工学ラボ ↗
                </a>
                <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer">
                  リサーチコーディネート株式会社 ↗
                </a>
                <a href={LEAFLET_PDF} download>
                  リーフレット（PDF）
                </a>
                <Link href="/">くまウォッチに戻る</Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <div className="wrap">
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}
