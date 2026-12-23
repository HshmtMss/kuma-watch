import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { wildlifeDsUrl } from "@/lib/company-links";
import { govWildlifeHref, SAMPLE_REPORT, verifiedPlanMunis } from "@/lib/damage-plans";
import { isDamagePlanReleased } from "@/lib/damage-plan-flag";

/**
 * 自治体向け「市町村別 野生動物の被害と対策計画」の入り口。
 *
 * 一般向けの市町村ページ (/place) からは自治体向けの中身を外し、ここにまとめる。
 * 原本と照合済みの市町村だけを県ごとに並べる。並びは市町村コード順 (被害の多い順にはしない)。
 */
export const metadata: Metadata = {
  title: "市町村別 野生動物の被害と対策計画｜自治体の方へ",
  description:
    "各市町村が公表している鳥獣被害防止計画の要点（被害額・目標・傾向）と、生息域の広がり、近隣市町村の計画を市町村ごとにまとめています。自治体・農業関係の方向けです。",
  robots: { index: false, follow: true },
};

export default function GovWildlifeIndexPage() {
  if (!isDamagePlanReleased()) notFound();

  const munis = [...verifiedPlanMunis()].sort((a, b) => a.cityCode.localeCompare(b.cityCode));
  const byPref = new Map<string, typeof munis>();
  for (const m of munis) {
    const list = byPref.get(m.pref) ?? [];
    list.push(m);
    byPref.set(m.pref, list);
  }

  return (
    <PageShell
      eyebrow={<p className="mb-2 text-sm font-semibold text-emerald-800">自治体・農業関係の方へ</p>}
      title="市町村別 野生動物の被害と対策計画"
      lead={`各市町村が公表している鳥獣被害防止計画を読み、被害額・目標・傾向の要点を市町村ごとにまとめました（${munis.length}市町村）。数字はすべて計画書の原本と照合しています。`}
    >
      <div className="not-prose grid gap-3 sm:grid-cols-2">
        <a
          href={SAMPLE_REPORT.href}
          className="block rounded-2xl border border-emerald-200 bg-emerald-50 p-4 hover:bg-emerald-100"
        >
          <span className="text-xs font-semibold text-emerald-800">見本</span>
          <span className="mt-1 block font-bold text-stone-900">
            {SAMPLE_REPORT.muni}の地域分析レポート →
          </span>
          <span className="mt-1 block text-[13px] leading-relaxed text-stone-600">
            ご相談いただくと、地区ごとの出没・被害の分析をこの形でお作りします。
          </span>
        </a>
        <a
          href={wildlifeDsUrl("kumawatch", "gov-wildlife")}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl border border-stone-200 bg-white p-4 hover:border-emerald-300"
        >
          <span className="text-xs font-semibold text-stone-500">ご相談</span>
          <span className="mt-1 block font-bold text-stone-900">
            野生動物対策のデータサイエンス ↗
          </span>
          <span className="mt-1 block text-[13px] leading-relaxed text-stone-600">
            獣医師とデータ分析のチームが、分析から対策の実行まで伴走します。
          </span>
        </a>
      </div>

      <h2>都道府県から探す</h2>
      <div className="not-prose divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
        {[...byPref.entries()].map(([pref, list]) => (
          <details key={pref} className="group px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold text-stone-800">
              <span>{pref}</span>
              <span className="text-sm font-normal text-stone-500">
                {list.length}市町村 <span className="inline-block transition group-open:rotate-90">›</span>
              </span>
            </summary>
            <ul className="mt-3 flex flex-wrap gap-2">
              {list.map((m) => (
                <li key={m.cityCode}>
                  <Link
                    href={govWildlifeHref(m.pref, m.muni)}
                    className="inline-block rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-800 hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    {m.muni}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <p className="text-sm text-stone-500">
        計画書を公表していない、または原本と照合できていない市町村は載せていません。
      </p>
    </PageShell>
  );
}
