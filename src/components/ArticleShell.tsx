import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ArticleProgressBar from "@/components/ArticleProgressBar";
import { ArticleFab, ArticleShareRow } from "@/components/ArticleShare";
import PageShell from "@/components/PageShell";
import RelatedProducts from "@/components/RelatedProducts";
import BearGearAffiliate from "@/components/BearGearAffiliate";
import WildlifeDsNote from "@/components/WildlifeDsNote";
import {
  getCategory,
  getReadingTime,
  getRelatedArticles,
  isUnderReview,
  tagToSlug,
  WILDLIFE_CATEGORIES,
  type ArticleMeta,
} from "@/lib/articles-meta";

const SITE_URL = "https://kuma-watch.jp";

type Props = {
  meta: ArticleMeta;
  children: ReactNode;
};

function formatDate(d: string): string {
  const t = Date.parse(d);
  if (!Number.isFinite(t)) return d;
  return new Date(t).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleShell({ meta, children }: Props) {
  // 再検証中の研究ダイジェストは本文を出さず、お知らせだけを出す (articles-meta の isUnderReview)。
  if (isUnderReview(meta.slug)) {
    return (
      <PageShell title={meta.title}>
        <div className="not-prose rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-stone-800">
          <p className="m-0 text-base font-bold text-stone-900">
            この記事は、内容を見直しています
          </p>
          <p className="m-0 mt-2">
            研究ダイジェストの一部に、紹介した論文の内容と異なる記述が見つかりました。
            そのため、すべての号を原典と照らし合わせて書き直しています。
            確認が済んだ号から順に公開を再開します。
          </p>
          <p className="m-0 mt-2">ご不便をおかけし、申し訳ありません。</p>
        </div>
        <p className="mt-6 text-sm">
          <Link href="/articles" className="font-semibold text-amber-700 underline">
            記事一覧へ
          </Link>
        </p>
      </PageShell>
    );
  }

  const url = `${SITE_URL}/articles/${meta.slug}`;
  const related = getRelatedArticles(meta.slug, 4);
  const category = getCategory(meta.category);
  const readingMinutes = getReadingTime(meta.slug);
  // クマ以外の野生動物の記事。クマ用グッズ欄は出さず、運営の取り組みの案内を置く。
  const isWildlife = WILDLIFE_CATEGORIES.includes(meta.category);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.publishedAt,
    dateModified: meta.updatedAt,
    inLanguage: "ja",
    articleSection: category?.name,
    author: {
      "@type": "Organization",
      name: "獣医工学ラボ",
      url: "https://vet-ai-lab.netlify.app/",
    },
    publisher: {
      "@type": "Organization",
      name: "KumaWatch",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icons/Icon-512.png`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: meta.tags.join(", "),
    timeRequired: `PT${readingMinutes}M`,
  };

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "記事一覧",
      item: `${SITE_URL}/articles`,
    },
  ];
  if (category) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: category.name,
      item: `${SITE_URL}/articles/category/${category.slug}`,
    });
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 4,
      name: meta.title,
      item: url,
    });
  } else {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: meta.title,
      item: url,
    });
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  const categoryHref = category
    ? `/articles/category/${category.slug}`
    : "/articles";

  /*
   * 記事ページの並び(2026-12 整理):
   *   パンくず → タイトル → リード → 日付・読む時間 → ヒーロー画像 → 本文
   *   → 共有 → (クマ: 対策グッズ / 野生動物: 運営の取り組み) → 関連記事 → 一覧へ戻る → タグ・注記
   * 以前は前後記事ナビと関連記事が重複し、区切り線・タグ・戻るボタンが積み重なっていたので、
   * 関連記事 4 本(同じカテゴリ優先)に一本化し、末尾の箱を減らした。
   */
  return (
    <PageShell
      title={meta.title}
      lead={meta.lead}
      eyebrow={
        <nav
          aria-label="パンくずリスト"
          className="not-prose mb-3 flex flex-wrap items-center gap-1 text-[13px] text-stone-500"
        >
          <Link href="/" className="hover:text-stone-900 hover:underline">
            ホーム
          </Link>
          <span aria-hidden>›</span>
          <Link href="/articles" className="hover:text-stone-900 hover:underline">
            記事一覧
          </Link>
          {category && (
            <>
              <span aria-hidden>›</span>
              <Link href={categoryHref} className="hover:text-stone-900 hover:underline">
                {category.name}
              </Link>
            </>
          )}
        </nav>
      }
    >
      <ArticleProgressBar />
      <ArticleFab backHref={categoryHref} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <p className="not-prose -mt-4 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-stone-500">
        <span>公開 {formatDate(meta.publishedAt)}</span>
        {meta.publishedAt !== meta.updatedAt && (
          <span>更新 {formatDate(meta.updatedAt)}</span>
        )}
        <span>読む時間 約{readingMinutes}分</span>
      </p>

      {meta.heroImage && (
        <figure className="not-prose -mx-5 mb-8 sm:mx-0">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-200 sm:rounded-2xl">
            <Image
              src={meta.heroImage}
              alt={`${meta.title} — 記事ヒーロー画像`}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          {meta.heroCredit && (
            <figcaption className="mt-2 px-5 text-[11px] text-gray-400 sm:px-0">
              {meta.heroCreditUrl ? (
                <a
                  href={meta.heroCreditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-600"
                >
                  {meta.heroCredit}
                </a>
              ) : (
                meta.heroCredit
              )}
            </figcaption>
          )}
        </figure>
      )}

      {children}

      <ArticleShareRow title={meta.title} url={url} />

      {isWildlife ? (
        <WildlifeDsNote slug={meta.slug} />
      ) : (
        <>
          <RelatedProducts slug={meta.slug} />

          {/* 定番の対策グッズ（Amazon検索リンク・アフィリエイト、フラグ裏）。クマの記事の末尾 */}
          <BearGearAffiliate className="not-prose mt-6" />
        </>
      )}

      <h2>あわせて読みたい</h2>
      <ul className="not-prose grid grid-cols-1 gap-3 sm:grid-cols-2">
        {related.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/articles/${r.slug}`}
              className="flex h-full overflow-hidden rounded-xl border border-stone-200 bg-white hover:border-amber-400 hover:bg-amber-50"
            >
              {r.heroImage && (
                <div className="relative h-auto w-24 shrink-0 sm:w-28">
                  <Image
                    src={r.heroImage}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1 p-3">
                <div className="text-[15px] font-semibold leading-snug text-stone-900">
                  {r.title}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="not-prose mt-6">
        <Link
          href={categoryHref}
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-[14px] font-semibold text-stone-800 shadow-sm hover:border-amber-400 hover:bg-amber-50"
        >
          <span aria-hidden>←</span>
          {category ? `${category.name}の記事一覧へ` : "記事一覧へ"}
        </Link>
      </div>

      <div className="not-prose mt-10 space-y-3 border-t border-stone-200 pt-6 text-[12px] leading-relaxed text-stone-500">
        {meta.tags.length > 0 && (
          <p className="m-0 flex flex-wrap gap-x-2 gap-y-1">
            {meta.tags.map((t) => (
              <Link
                key={t}
                href={`/articles/tag/${encodeURIComponent(tagToSlug(t))}`}
                className="hover:text-amber-700 hover:underline"
              >
                #{t}
              </Link>
            ))}
          </p>
        )}
        <p className="m-0">
          {isWildlife
            ? "この記事はくまウォッチ編集部が執筆しました。実際の対策や保護にあたっては、お住まいの自治体の最新情報や専門家の指示にも従ってください。"
            : "この記事はくまウォッチ編集部が執筆しました。実際のクマ対策にあたっては、各自治体の最新情報・専門家の指示・現地ガイドの判断にも従ってください。"}
        </p>
      </div>
    </PageShell>
  );
}
