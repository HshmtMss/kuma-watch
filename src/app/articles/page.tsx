import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ArticleCard from "@/components/ArticleCard";
import ArticleAxisNav from "@/components/ArticleAxisNav";
import {
  ARTICLES,
  ARTICLE_AXES,
  CATEGORIES,
  getArticlesByCategory,
  getAxisOfCategory,
  type ArticleMeta,
} from "@/lib/articles-meta";

const SITE_URL = "https://kuma-watch.jp";

export const metadata: Metadata = {
  title: "クマ対策・獣害対策の記事一覧｜獣医師監修",
  description:
    "獣医師監修・獣医工学ラボ運営。クマと遭遇したらどうするか、秋のクマ対策、クマよけスプレーの使い方、山菜採り・きのこ狩りの安全、ツキノワグマとヒグマの違いなど、登山・キャンプ・山仕事・通学路の安全に役立つ記事を整理。シカ・イノシシ・サルなどの獣害対策や、けがをした野生動物・外来種など野生動物の保護の記事もあります。",
  alternates: { canonical: `${SITE_URL}/articles` },
  openGraph: {
    title: "クマ対策・獣害対策の記事一覧｜獣医師監修",
    description:
      "獣医師監修。クマ対策の解説記事に加え、獣害対策・野生動物の保護の記事も。登山・キャンプ・山仕事・通学路の安全に。",
    url: `${SITE_URL}/articles`,
    type: "website",
  },
};

// ISR: 5 分ごとに記事一覧を再生成。新規記事や順序変更を CDN に短い遅延で反映する。
export const revalidate = 300;

type SearchParams = Promise<{ cat?: string }>;

export default async function ArticlesIndexPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const byDate = (list: ArticleMeta[]) =>
    [...list].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  // ?cat= は「軸 (bear)」か「カテゴリ slug」。旧リンク (?cat=encounter 等) もそのまま効く。
  const bearAxis = ARTICLE_AXES.find((a) => a.id === "bear")!;
  const selectedCategory = CATEGORIES.find(
    (c) => c.slug === sp.cat && getArticlesByCategory(c.id).length > 0,
  );
  const activeAxis = sp.cat === "bear"
    ? bearAxis
    : selectedCategory
      ? getAxisOfCategory(selectedCategory.id)
      : null;

  const visibleArticles: ArticleMeta[] = selectedCategory
    ? getArticlesByCategory(selectedCategory.id)
    : activeAxis
      ? byDate(ARTICLES.filter((a) => activeAxis.categories.includes(a.category)))
      : byDate(ARTICLES);

  const listHeading = selectedCategory
    ? `${selectedCategory.name}の記事`
    : activeAxis
      ? `${activeAxis.name}の記事`
      : "新しい順";

  return (
    <PageShell
      title="記事一覧"
      lead="クマ対策を中心に、シカ・イノシシなどの獣害対策と、野生動物の保護の記事を、獣医師の監修でまとめています。"
      eyebrow={
          <nav
            aria-label="パンくずリスト"
            className="not-prose mb-3 flex flex-wrap items-center gap-1 text-[13px] text-stone-500"
          >
            <Link href="/" className="hover:text-stone-900">
              ホーム
            </Link>
            <span>›</span>
            <span className="font-semibold text-stone-700">記事一覧</span>
          </nav>
      }
    >

      <ArticleAxisNav
        activeAxis={activeAxis?.id ?? null}
        activeCategorySlug={selectedCategory?.slug ?? (sp.cat === "bear" ? "bear" : undefined)}
        categoryHref={(slug) => `/articles?cat=${slug}`}
      />

      <section className="not-prose">
        <div className="mb-3 flex items-baseline justify-between border-b border-stone-200 pb-2">
          <h2 className="text-lg font-bold text-stone-900">{listHeading}</h2>
          <span className="text-sm tabular-nums text-stone-500">
            {visibleArticles.length}本
          </span>
        </div>
        {selectedCategory && (
          <p className="mb-4 text-[15px] leading-relaxed text-stone-700">
            {selectedCategory.lead}
          </p>
        )}
        <ul className="space-y-4">
          {visibleArticles.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
