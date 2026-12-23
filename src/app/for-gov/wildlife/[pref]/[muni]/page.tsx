import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import DamagePlanPanel from "@/components/DamagePlanPanel";
import DistributionSection from "@/components/DistributionSection";
import { getPlaceCell } from "@/lib/place-index";
import {
  formatAmountK,
  getDamagePlanByName,
  getDistribution,
  govWildlifeHref,
  neighborPlans,
  speciesTotals,
  verifiedPlanMunis,
} from "@/lib/damage-plans";
import { isDamagePlanReleased } from "@/lib/damage-plan-flag";

/**
 * 市町村ごとの「野生動物の被害と対策計画」ページ (自治体の担当者・関係者向け)。
 *
 * 市町村ページ (/place/{県}/{市}) は住民がクマの出没を確かめる場所なので、
 * 自治体向けの中身 (計画の要点・生息域・近隣の計画) はすべてこちらに置く。
 * 一覧は /for-gov/wildlife。旧 URL /place/{県}/{市}/wildlife は next.config で 308。
 * 計画書を取り込み、原本と照合済みの市町村だけ生成する。
 * 公開前の確認期間は noindex。フラグが OFF なら 404。
 */
export const dynamicParams = false;

type Props = { params: Promise<{ pref: string; muni: string }> };

export function generateStaticParams() {
  return verifiedPlanMunis().map(({ pref, muni }) => ({ pref, muni }));
}

function decode(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

function lookup(pref: string, muni: string) {
  return getDamagePlanByName(pref, muni);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pref: p, muni: m } = await params;
  const pref = decode(p);
  const muni = decode(m);
  const plan = lookup(pref, muni);
  if (!plan || !isDamagePlanReleased()) {
    return { title: "ページが見つかりません", robots: { index: false } };
  }
  return {
    title: `${muni}の野生動物の被害と対策計画`,
    description: `${pref}${muni}が公表している鳥獣被害防止計画の要点（被害額・目標・傾向）と、生息域の広がり、近隣市町村の計画をまとめています。`,
    robots: { index: false, follow: true },
  };
}

export default async function WildlifePage({ params }: Props) {
  const { pref: p, muni: m } = await params;
  const pref = decode(p);
  const muni = decode(m);
  if (!isDamagePlanReleased()) notFound();
  const plan = lookup(pref, muni);
  if (!plan) notFound();

  const cell = await getPlaceCell(pref, muni);
  const dist = getDistribution(plan.cityCode);
  const neighbors = neighborPlans(plan.cityCode);
  const muniHref = `/place/${encodeURIComponent(pref)}/${encodeURIComponent(muni)}`;

  return (
    <PageShell
      eyebrow={`${pref} ${muni}`}
      title={`${muni}の野生動物の被害と対策計画`}
      lead={`${muni}が公表している鳥獣被害防止計画の要点と、生息域の広がり、近隣の市町村の計画をまとめました。自治体・農業関係の方向けのページです。`}
    >
      <p className="not-prose flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href="/for-gov/wildlife" className="text-emerald-800 underline underline-offset-2">
          ← 市町村の一覧
        </Link>
        <Link href={muniHref} className="text-stone-600 underline underline-offset-2">
          {muni}のクマ出没情報
        </Link>
      </p>

      <DamagePlanPanel plan={plan} muni={muni} bearCount365d={cell?.count365d ?? 0} />

      {dist && <DistributionSection dist={dist} muni={muni} />}

      {neighbors.length > 0 && (
        <section className="not-prose my-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
          <h2 className="m-0 text-lg font-bold text-stone-900">近隣の市町村の計画</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-stone-700">
            中心から約 35km 以内の市町村の計画を、近い順に並べました（被害の多い少ないの順位ではありません）。
          </p>
          <ul className="mt-3 divide-y divide-stone-100">
            {neighbors.map(({ plan: n }) => {
              const nm = verifiedPlanMunis().find((x) => x.cityCode === n.cityCode);
              const top = speciesTotals(n).slice(0, 3);
              return (
                <li key={n.cityCode} className="py-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    {nm ? (
                      <Link
                        href={govWildlifeHref(nm.pref, nm.muni)}
                        className="font-semibold text-emerald-800 underline underline-offset-2"
                      >
                        {n.muni}
                      </Link>
                    ) : (
                      <span className="font-semibold">{n.muni}</span>
                    )}
                    <span className="text-xs text-stone-500">{n.period}</span>
                  </div>
                  <p className="m-0 mt-0.5 text-stone-700">
                    {top.length
                      ? top.map((t) => `${t.species} ${formatAmountK(t.amountK)}`).join("、")
                      : "被害額の記載なし"}
                    {n.damage?.year && (
                      <span className="ml-1 text-xs text-stone-500">（{n.damage.year}）</span>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-stone-500">
            各市町村の計画書の被害の現状表から、動物ごとに合算して多い順に最大 3 種を示しています。基準年度は市町村によって異なります。
          </p>
        </section>
      )}
    </PageShell>
  );
}
