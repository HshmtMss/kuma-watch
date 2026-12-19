import type { Metadata } from "next";
import Link from "next/link";
import { createElement, type ReactNode } from "react";
import {
  Shield,
  BookOpen,
  LineChart,
  Landmark,
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Mountain,
  Tent,
  Footprints,
  Wheat,
  Car,
  SprayCan,
  Bell,
  Zap,
  PhoneCall,
  ShoppingBag,
  PawPrint,
  Fence,
  HeartHandshake,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import HoneyButton from "./HoneyButton";
import GameButton from "./GameButton";
import { isLearnHubReleased } from "@/lib/learn-flag";
import {
  ARTICLES,
  ARTICLE_AXES,
  getArticlesByCategory,
  getCategory,
  type ArticleAxis,
} from "@/lib/articles-meta";
import {
  sortedResearchEntries,
  RESEARCH_CATEGORY_LABEL,
} from "@/lib/research-entries";
import announcementsData from "@/../public/data/gov-announcements.json";

const SITE_URL = "https://kuma-watch.jp";

export const metadata: Metadata = {
  title: "学ぶ・備える｜クマから身を守る方法と記事・研究・政府の発表｜くまウォッチ",
  description:
    "獣医師監修。クマに出会ったときの対処、シーン別の備え、スプレー・鈴・電気柵。クマ対策・獣害対策・野生動物の保護の記事、出没データの研究レポート、環境省・農水省の発表まで、1ページにまとめました。",
  alternates: { canonical: `${SITE_URL}/learn` },
  // 公開フラグ OFF の間は検索に出さない（段階公開）。
  robots: isLearnHubReleased() ? undefined : { index: false, follow: false },
};

/* ───────── データ ───────── */

type Row = { icon: ReactNode; t: string; d: string; href: string };

const SCENES: Row[] = [
  { icon: <Mountain size={22} />, t: "登山・ハイキング", d: "音を出す・単独を避ける・時間帯", href: "/articles/trail-running" },
  { icon: <Tent size={22} />, t: "キャンプ・川遊び", d: "食料の管理・においを残さない", href: "/articles/camping" },
  { icon: <Footprints size={22} />, t: "通学・通勤・散歩", d: "出没情報の確認・集団で・明るい道", href: "/articles/school-route" },
  { icon: <Wheat size={22} />, t: "農作業・畑・果樹", d: "誘引物を断つ・電気柵・見回り", href: "/articles/bear-agriculture" },
  { icon: <Car size={22} />, t: "ドライブ・車道", d: "飛び出し・夜間・見かけたら", href: "/articles/vehicle-collision" },
];

const TOOLS: Row[] = [
  { icon: <SprayCan size={22} />, t: "クマ撃退スプレー", d: "選び方・携行・使い方", href: "/articles/bear-spray" },
  { icon: <Bell size={22} />, t: "鈴・ラジオで音を出す", d: "「人がいる」と知らせて遭遇を防ぐ", href: "/articles/bear-bell" },
  { icon: <Zap size={22} />, t: "電気柵で囲う", d: "畑・家まわりを守る設置のコツ", href: "/articles/electric-fence" },
  { icon: <PhoneCall size={22} />, t: "見かけたら通報する", d: "自治体・110番への連絡と共有", href: "/measures" },
  { icon: <ShoppingBag size={22} />, t: "対策グッズ・製品を見る", d: "スプレー・鈴・電気柵・忌避剤ほか", href: "/products" },
];

const AXIS_ICON: Record<ArticleAxis["id"], LucideIcon> = {
  bear: PawPrint,
  damage: Fence,
  conservation: HeartHandshake,
};

const MINISTRY: Record<string, string> = { env: "環境省", maff: "農水省", rinya: "林野庁" };

type Gov = { id: string; ministry: string; date: string; title: string; url: string };

/** 2026-12-18 → 2026年12月18日 */
function jpDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? `${m[1]}年${Number(m[2])}月${Number(m[3])}日` : iso;
}

function axisCount(axis: ArticleAxis): number {
  return axis.categories.reduce((n, c) => n + getArticlesByCategory(c).length, 0);
}

/* ───────── 部品 ───────── */

function RowItem({ row, tone }: { row: Row; tone?: "g" }) {
  return (
    <Link className={`row-item${tone ? ` ${tone}` : ""}`} href={row.href}>
      <span className="ric" aria-hidden>{row.icon}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span className="t">{row.t}</span>
        <span className="d" style={{ display: "block" }}>{row.d}</span>
      </span>
      <span className="chev" aria-hidden>
        <ChevronRight size={20} strokeWidth={2} />
      </span>
    </Link>
  );
}

/** 4 つの大きな区切りの見出し。番号・アイコン・一言説明をそろえる。 */
function BlockHead({
  n,
  icon,
  title,
  lead,
  tone,
}: {
  n: number;
  icon: LucideIcon;
  title: string;
  lead: string;
  tone: "honey" | "cedar" | "high" | "ink";
}) {
  return (
    <div className={`block-h t-${tone}`}>
      <span className="bbadge" aria-hidden>
        {createElement(icon, { size: 26 })}
      </span>
      <div>
        <span className="bnum">{String(n).padStart(2, "0")}</span>
        <h2>{title}</h2>
        <p className="blead">{lead}</p>
      </div>
    </div>
  );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="more" href={href}>
      {children} <ArrowRight size={16} strokeWidth={2} />
    </Link>
  );
}

const JUMPS = [
  { id: "safety", label: "身を守る", icon: Shield },
  { id: "articles", label: "記事", icon: BookOpen },
  { id: "research", label: "研究", icon: LineChart },
  { id: "policy", label: "政府の発表", icon: Landmark },
] as const;

/* ───────── ページ ───────── */

export default function LearnPage() {
  const latestArticles = [...ARTICLES]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0))
    .slice(0, 4);
  const research = sortedResearchEntries().slice(0, 3);
  const gov = [...((announcementsData.items ?? []) as Gov[])]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <span className="eyebrow">獣医師がまとめました</span>
          <h1>
            知って、<span className="hl">そなえる。</span>
          </h1>
          <p className="hero-lead">
            身を守る方法から、記事・研究・政府の発表まで。
            <br />
            クマと野生動物について、このページにまとめました。
          </p>
        </div>
      </header>

      {/* ページ内の目次。スクロールしても上に残る。 */}
      <nav className="jump" aria-label="このページの目次">
        <div className="wrap">
          <ul>
            {JUMPS.map((j) => (
              <li key={j.id}>
                <a href={`#${j.id}`}>
                  {createElement(j.icon, { size: 16, "aria-hidden": true })}
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="wrap">
        {/* ── 01 身を守る ── */}
        <section id="safety" className="block">
          <BlockHead
            n={1}
            icon={Shield}
            title="身を守る"
            lead="もしもの前に知っておく、今すぐできる備えと、とっさの対処。"
            tone="honey"
          />

          <HoneyButton label="まず覚える・合言葉" />
          <GameButton />

          <h3 className="sub">
            <span className="dot high" aria-hidden />
            もしも、出会ってしまったら
          </h3>
          <div className="mishmo">
            <div className="mh">
              <AlertTriangle size={20} /> あわてず、背を向けない
            </div>
            <div className="mstep">
              <span className="num">1</span>
              <span>
                <span className="when" style={{ display: "block" }}>遠い（気づかれていない）</span>
                <span className="do">その場で立ち止まり、静かに来た道を戻る</span>
              </span>
            </div>
            <div className="mstep">
              <span className="num">2</span>
              <span>
                <span className="when" style={{ display: "block" }}>近い（見合っている）</span>
                <span className="do">クマを見ながら、ゆっくり後退。走らない・騒がない</span>
              </span>
            </div>
            <div className="mstep">
              <span className="num">3</span>
              <span>
                <span className="when" style={{ display: "block" }}>突進された</span>
                <span className="do">スプレーを噴射。伏せて両手で頭と首を守る</span>
              </span>
            </div>
            <Link className="mlink" href="/articles/encounter">
              距離・夜間・子グマ…くわしい対処を見る <ArrowRight size={15} strokeWidth={2} />
            </Link>
          </div>

          <h3 className="sub">
            <span className="dot" aria-hidden />
            でかける前に、シーンから備える
          </h3>
          <div className="rows grid2">
            {SCENES.map((r) => (
              <RowItem key={r.t} row={r} />
            ))}
          </div>

          <h3 className="sub">
            <span className="dot honey" aria-hidden />
            道具でそなえる・見かけたら伝える
          </h3>
          <div className="rows grid2">
            {TOOLS.map((r) => (
              <RowItem key={r.t} row={r} tone="g" />
            ))}
          </div>
        </section>

        {/* ── 02 記事 ── */}
        <section id="articles" className="block">
          <BlockHead
            n={2}
            icon={BookOpen}
            title="記事を読む"
            lead={`獣医師が監修した記事、全${ARTICLES.length}本。テーマを選んで読めます。`}
            tone="cedar"
          />

          <ul className="axes">
            {ARTICLE_AXES.map((axis) => (
              <li key={axis.id}>
                <Link className={`axis a-${axis.id}`} href={axis.href}>
                  <span className="aic" aria-hidden>
                    {createElement(AXIS_ICON[axis.id], { size: 24 })}
                  </span>
                  <span className="atx">
                    <span className="an">
                      {axis.name}
                      <span className="ac">{axisCount(axis)}本</span>
                    </span>
                    <span className="ab">{axis.blurb}</span>
                  </span>
                  <span className="chev" aria-hidden>
                    <ChevronRight size={20} strokeWidth={2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="sub">
            <span className="dot cedar" aria-hidden />
            新しい記事
          </h3>
          <ul className="lst">
            {latestArticles.map((a) => (
              <li key={a.slug}>
                <Link href={`/articles/${a.slug}`}>
                  <span className="meta">
                    <span className="pin cedar">{getCategory(a.category)?.name ?? "記事"}</span>
                    {jpDate(a.publishedAt)}
                  </span>
                  <span className="l">{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <MoreLink href="/articles">記事一覧を見る</MoreLink>
        </section>

        {/* ── 03 研究レポート ── */}
        <section id="research" className="block">
          <BlockHead
            n={3}
            icon={LineChart}
            title="研究レポート"
            lead="全国の出没データを、毎日・毎週・毎月まとめて分析しています。"
            tone="high"
          />
          <ul className="lst">
            {research.map((r) => (
              <li key={r.slug}>
                <Link href={`/research/${r.slug}`}>
                  <span className="meta">
                    <span className="pin high">{RESEARCH_CATEGORY_LABEL[r.category]}</span>
                    {jpDate(r.publishedAt)}
                  </span>
                  <span className="l">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <MoreLink href="/research">研究レポートをすべて見る</MoreLink>
        </section>

        {/* ── 04 政府の発表 ── */}
        <section id="policy" className="block">
          <BlockHead
            n={4}
            icon={Landmark}
            title="政府の発表"
            lead="環境省・農林水産省などが出したクマ・野生動物の発表です。"
            tone="ink"
          />
          <ul className="lst">
            {gov.map((g) => (
              <li key={g.id}>
                <a href={g.url} target="_blank" rel="noopener noreferrer">
                  <span className="meta">
                    <span className="pin">{MINISTRY[g.ministry] ?? "政府"}</span>
                    {jpDate(g.date)}
                    <ExternalLink size={12} aria-label="外部サイト" />
                  </span>
                  <span className="l">{g.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <MoreLink href="/policy">政府の発表をすべて見る</MoreLink>
        </section>
      </div>
    </>
  );
}
