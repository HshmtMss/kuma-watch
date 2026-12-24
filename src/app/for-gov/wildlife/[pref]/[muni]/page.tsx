import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import DamagePlanPanel, { GovConsultBox, GovSection } from "@/components/DamagePlanPanel";
import DistributionSection from "@/components/DistributionSection";
import GovBearSection from "@/components/GovBearSection";
import GovDataSection from "@/components/GovDataSection";
import PrintButton from "@/components/PrintButton";
import { getPlaceCell, getRecordsForPlace } from "@/lib/place-index";
import { JAPAN_MUNICIPALITIES } from "@/data/japan-municipalities";
import {
  formatAmountK,
  getDamagePlanByName,
  getDistribution,
  govWildlifeHref,
  neighborPlans,
  namedSpeciesTotals,
  verifiedPlanMunis,
} from "@/lib/damage-plans";
import { isDamagePlanReleased } from "@/lib/damage-plan-flag";
import { jstDaysAgo } from "@/lib/jst-date";

/**
 * 市町村ごとの「野生動物の被害と対策計画」ページ (自治体の担当者・関係者向け)。
 *
 * 市町村ページ (/place/{県}/{市}) は住民がクマの出没を確かめる場所なので、
 * 自治体向けの中身 (計画の要点・生息域・近隣の計画) はすべてこちらに置く。
 * 一覧は /for-gov/wildlife。旧 URL /place/{県}/{市}/wildlife は next.config で 308。
 * 計画書を取り込み、原本と照合済みの市町村だけ生成する。
 * 2026-12-23 から検索に出す (「〇〇市 鳥獣被害」で担当者が直接来られるように)。フラグが OFF なら 404。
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
    description: `${pref}${muni}が公表している鳥獣被害防止計画に沿って、被害額・目標・傾向の要点と、シカ・イノシシ・クマの生息域の広がりやクマの出没記録など既存のデータを合わせた無料の分析です。`,
    alternates: { canonical: `https://kuma-watch.jp${govWildlifeHref(pref, muni)}` },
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
  const bearRecords = await getRecordsForPlace(pref, muni, Number.MAX_SAFE_INTEGER);
  const master = JAPAN_MUNICIPALITIES.find((x) => x.cityCode === plan.cityCode);
  const bearFrom = jstDaysAgo(365 * 3);
  const hasBear = bearRecords.some((r) => r.date && r.date >= bearFrom);
  const dist = getDistribution(plan.cityCode);
  const neighbors = neighborPlans(plan.cityCode);
  const muniHref = `/place/${encodeURIComponent(pref)}/${encodeURIComponent(muni)}`;

  const extraToc = [
    ...(hasBear ? [{ id: "bear", label: "クマの出没" }] : []),
    ...(dist && Object.values(dist.bySpecies).some((pts) => pts.length > 0)
      ? [{ id: "distribution", label: "生息域" }]
      : []),
    ...(neighbors.length > 0 ? [{ id: "neighbors", label: "近隣の計画" }] : []),
    { id: "possible", label: "データがあれば" },
  ];

  return (
    <PageShell
      eyebrow={
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
            自治体の方へ
          </span>
          <span className="rounded-full border border-slate-300 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            無料分析
          </span>
          <span className="text-slate-500">
            {pref} {muni}
          </span>
        </div>
      }
      title={`${muni}の野生動物の被害と対策計画`}
    >
      <div className="gov-print not-prose mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm print:hidden">
        <Link href="/for-gov/wildlife" className="text-sky-800 underline underline-offset-2">
          ← 市町村の一覧
        </Link>
        <Link href={muniHref} className="text-slate-600 underline underline-offset-2">
          {muni}のクマ出没情報
        </Link>
        <span className="ml-auto">
          <PrintButton />
        </span>
      </div>
      <p className="not-prose mb-4 hidden text-xs text-slate-500 print:block">
        くまウォッチ（獣医師開発のクマ警戒レベルマップ）　https://kuma-watch.jp/for-gov/wildlife/{pref}/{muni}
      </p>

      <DamagePlanPanel
        plan={plan}
        muni={muni}
        bearCount365d={cell?.count365d ?? 0}
        extraToc={extraToc}
      />

      {hasBear && (
        <GovBearSection
          muni={muni}
          records={bearRecords}
          centerLat={cell?.latCentroid ?? master?.lat ?? 0}
          centerLon={cell?.lonCentroid ?? master?.lon ?? 0}
          boundaryUrl={master ? `/data/boundaries/${master.cityCode.slice(0, 2)}.json` : undefined}
          boundaryCode={master?.cityCode}
        />
      )}

      {dist && <DistributionSection dist={dist} muni={muni} />}

      {neighbors.length > 0 && (
        <div className="not-prose">
          <GovSection id="neighbors" title="近隣の市町村の計画">
            <p className="m-0 text-sm leading-relaxed text-slate-600">
              中心から約 35km 以内の市町村の計画を、近い順に並べました（被害の多い少ないの順位ではありません）。
            </p>
            <ul className="mt-3 divide-y divide-slate-100">
              {neighbors.map(({ plan: n }) => {
                const nm = verifiedPlanMunis().find((x) => x.cityCode === n.cityCode);
                const top = namedSpeciesTotals(n).slice(0, 3);
                return (
                  <li key={n.cityCode} className="py-2.5 text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      {nm ? (
                        <Link
                          href={govWildlifeHref(nm.pref, nm.muni)}
                          className="font-semibold text-sky-800 underline underline-offset-2"
                        >
                          {n.muni}
                        </Link>
                      ) : (
                        <span className="font-semibold text-slate-800">{n.muni}</span>
                      )}
                      <span className="text-xs text-slate-500">{n.period}</span>
                    </div>
                    <p className="m-0 mt-0.5 text-slate-700">
                      {top.length
                        ? top.map((t) => `${t.species} ${formatAmountK(t.amountK)}`).join("、")
                        : "被害額の記載なし"}
                      {n.damage?.year && (
                        <span className="ml-1 text-xs text-slate-500">（{n.damage.year}）</span>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 mb-0 text-xs text-slate-500">
              各市町村の計画書の被害の現状表から、動物ごとに合算して多い順に最大 3 種を示しています。基準年度は市町村によって異なります。
            </p>
          </GovSection>
        </div>
      )}

      <div className="not-prose">
        <div className="not-prose">
        <GovDataSection plan={plan} muni={muni} />
      </div>

      <GovConsultBox muni={muni} />
      </div>
    </PageShell>
  );
}
