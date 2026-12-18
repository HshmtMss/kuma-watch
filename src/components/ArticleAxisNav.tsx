import Link from "next/link";
import { createElement } from "react";
import { PawPrint, Fence, HeartHandshake, type LucideIcon } from "lucide-react";
import CategoryTiles, { type CategoryTileItem } from "@/components/CategoryTiles";
import {
  ARTICLE_AXES,
  CATEGORIES,
  getArticlesByCategory,
  type ArticleAxis,
} from "@/lib/articles-meta";

const AXIS_ICON: Record<ArticleAxis["id"], LucideIcon> = {
  bear: PawPrint,
  damage: Fence,
  conservation: HeartHandshake,
};

function axisCount(axis: ArticleAxis): number {
  return axis.categories.reduce(
    (n, c) => n + getArticlesByCategory(c).length,
    0,
  );
}

/**
 * 記事一覧・カテゴリページ共通の入口。
 * 1 段目: クマ対策 / 獣害対策 / 野生動物の保護 の 3 つの軸。
 * 2 段目: クマ対策を選んでいるときだけ、その中の分野(遭遇・装備…)を出す。
 * 以前は 10 カテゴリを 1 面に並べていて、軸の違う記事が混ざって見えていた。
 */
export default function ArticleAxisNav({
  activeAxis,
  activeCategorySlug,
  categoryHref = (slug) => `/articles/category/${slug}`,
}: {
  /** 選択中の軸。null なら「すべて」。 */
  activeAxis: ArticleAxis["id"] | null;
  /** クマの分野を選んでいるときの slug。軸全体なら "bear"。 */
  activeCategorySlug?: string;
  categoryHref?: (slug: string) => string;
}) {
  const bear = ARTICLE_AXES.find((a) => a.id === "bear")!;
  const bearCategories = CATEGORIES.filter(
    (c) => bear.categories.includes(c.id) && getArticlesByCategory(c.id).length > 0,
  ).sort((a, b) => a.order - b.order);

  return (
    <div className="not-prose mb-6">
      <nav aria-label="記事の種類" className="mb-4">
        <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-3">
          {ARTICLE_AXES.map((axis) => {
            const active = axis.id === activeAxis;
            return (
              <li key={axis.id}>
                <Link
                  href={active ? "/articles" : axis.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full items-center gap-3 rounded-2xl border px-4 py-3 transition ${
                    active
                      ? "border-amber-500 bg-amber-50 shadow-sm"
                      : "border-stone-200 bg-white hover:border-amber-300 hover:bg-amber-50/40"
                  }`}
                >
                  {createElement(AXIS_ICON[axis.id], {
                    size: 26,
                    strokeWidth: 1.7,
                    className: active ? "shrink-0 text-amber-600" : "shrink-0 text-stone-500",
                    "aria-hidden": true,
                  })}
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-1.5">
                      <span className="text-[16px] font-bold text-stone-900">
                        {axis.name}
                      </span>
                      <span className="text-[13px] tabular-nums text-stone-500">
                        {axisCount(axis)}本
                      </span>
                    </span>
                    <span className="block text-[13px] leading-snug text-stone-600">
                      {axis.blurb}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {activeAxis === "bear" && (
        <CategoryTiles
          title="クマ対策の分野"
          activeKey={activeCategorySlug ?? "bear"}
          items={[
            {
              key: "bear",
              href: "/articles?cat=bear",
              label: "クマ対策すべて",
              count: axisCount(bear),
              icon: PawPrint,
            },
            ...bearCategories.map<CategoryTileItem>((c) => ({
              key: c.slug,
              href: categoryHref(c.slug),
              label: c.name,
              count: getArticlesByCategory(c.id).length,
            })),
          ]}
        />
      )}
    </div>
  );
}
