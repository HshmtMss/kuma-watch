import { FileText } from "lucide-react";
import { jstToday } from "@/lib/jst-date";
import { wildlifeDsUrl } from "@/lib/company-links";
import {
  formatAmountK,
  formatAreaA,
  areaWideLabel,
  damageLabel,
  isAreaWideJoint,
  otherMembers,
  isBearSpecies,
  isPlanExpired,
  SAMPLE_REPORT,
  type DamagePlan,
} from "@/lib/damage-plans";

/**
 * 市町村ページの「野生動物による農作物被害」欄。
 *
 * 中身は、その自治体自身が公表している鳥獣被害防止計画の要点だけ。
 * 数字は計画書どおりに出し、必ず出典 (計画書 PDF とページ) を添える。
 * 目標は「計画で掲げた目標」として並べるだけで、達成・未達の評価はしない。
 * 最後に、地区ごとの分析は相談で作れることを控えめに案内する。
 */
export default function DamagePlanPanel({
  plan,
  muni,
  bearCount365d,
}: {
  plan: DamagePlan;
  muni: string;
  bearCount365d: number;
}) {
  const d = plan.damage;
  const rows = (d?.rows ?? [])
    .filter((r) => r.amountK != null && r.amountK > 0)
    .sort((a, b) => (b.amountK ?? 0) - (a.amountK ?? 0));
  const maxAmount = rows[0]?.amountK ?? 0;
  const zeroOrUnknown = (d?.rows ?? []).filter(
    (r) => r.amountK == null || r.amountK === 0,
  );

  // 推移は「全体」があればそれ、無ければ被害額が最大の動物。
  const trend =
    plan.trend.find((t) => t.species === "全体") ??
    plan.trend.find((t) => t.species === rows[0]?.species) ??
    null;
  const trendPointsRaw = (trend?.points ?? []).filter((p) => p.amountK != null);
  // 計画書の中で、推移表の最新年度と「被害の現状」表の値が食い違うことがある
  // (原本の転記ずれ)。読者が混乱するので、その場合は推移を出さない。
  const trendConsistent = (() => {
    if (!trend || !d?.year) return true;
    const yr = toHalf(d.year).match(/[0-9]+/)?.[0];
    const pt = trendPointsRaw.find(
      (p) => yr && new RegExp(`(^|[^0-9])${yr}([^0-9]|$)`).test(toHalf(p.year)),
    );
    const same = d.rows.filter((r) => r.species === trend.species && r.amountK != null);
    const cur =
      trend.species === "全体"
        ? d.totalAmountK
        : same.length
          ? same.reduce((a, r) => a + (r.amountK ?? 0), 0)
          : null;
    return pt == null || cur == null || pt.amountK === cur;
  })();
  const trendPoints = trendConsistent ? trendPointsRaw : [];
  const trendMax = Math.max(0, ...trendPoints.map((p) => p.amountK ?? 0));

  // 目標は「全体・獣類・鳥類」のようなまとめの行があればそれだけを出す
  // (動物ごとに並べると長く、表どうしの細かい食い違いも目立つため)。
  const AGG = /全体|合計|獣類|鳥類/;
  const shownTargets = plan.targets.some((t) => AGG.test(t.scope))
    ? plan.targets.filter((t) => AGG.test(t.scope))
    : plan.targets;

  // 「ツキノワグマ」は濁音、「アナグマ」はクマではない。
  const hasBearRow = (d?.rows ?? []).some((r) => isBearSpecies(r.species));

  return (
    <section className="not-prose my-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
      <h2 className="m-0 text-lg font-bold text-stone-900">
        {muni}の野生動物による{damageLabel(plan)}被害
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-700">
        {muni}が公表している「{plan.planTitle ?? "鳥獣被害防止計画"}」
        {plan.period ? `（計画期間 ${plan.period}）` : ""}
        の内容を、原本の数字のまま整理しました。
        {plan.status === "joint" && otherMembers(plan).length
          ? `この計画は${otherMembers(plan).join("・")}と共同で作られています。`
          : ""}
        {isAreaWideJoint(plan)
          ? `被害の数字は${areaWideLabel(plan)}の値で、${plan.muni}だけの内訳は計画書にありません。`
          : ""}
        {isPlanExpired(plan, jstToday())
          ? "この計画の期間は終わっていますが、新しい計画が公開されていないため、公開されている最新版を載せています。"
          : ""}
      </p>

      {d && d.totalAmountK != null && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-[15px] text-stone-800">
          {d.year ?? ""}の{damageLabel(plan)}被害は、合計
          <strong className="mx-1 text-lg font-bold text-emerald-900">
            {formatAmountK(d.totalAmountK)}
          </strong>
          {d.totalAreaA != null && <>（被害面積 {formatAreaA(d.totalAreaA)}）</>}
          です。
        </p>
      )}

      {rows.length > 0 && (
        <div className="mt-5">
          <h3 className="m-0 text-[15px] font-bold text-stone-800">
            動物ごとの被害額{d?.year ? `（${d.year}）` : ""}
          </h3>
          <ul className="mt-2 space-y-2">
            {rows.map((r) => (
              <li key={r.species + (r.crops ?? "")}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-stone-800">
                    {r.species}
                    {r.crops && (
                      <span className="ml-1.5 text-xs font-normal text-stone-500">
                        {r.crops}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 tabular-nums text-stone-700">
                    {formatAmountK(r.amountK!)}
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-stone-100">
                  <div
                    className="h-2 rounded-full bg-emerald-600"
                    style={{
                      width: `${Math.max(2, ((r.amountK ?? 0) / maxAmount) * 100)}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {zeroOrUnknown.length > 0 && (
            <p className="mt-2 text-xs text-stone-500">
              被害額の記載がない・0 円の動物: {zeroOrUnknown.map((r) => r.species).join("、")}
            </p>
          )}
        </div>
      )}

      {trendPoints.length >= 2 && (
        <div className="mt-6">
          <h3 className="m-0 text-[15px] font-bold text-stone-800">
            被害額の推移（{trend!.species === "全体" ? "全体" : trend!.species}・単位 万円）
          </h3>
          <div className="mt-3 flex h-36 items-end gap-2">
            {trendPoints.map((p) => {
              const h = trendMax > 0 ? ((p.amountK ?? 0) / trendMax) * 100 : 0;
              return (
                <div
                  key={p.year}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                >
                  <span className="mb-1 text-[11px] tabular-nums text-stone-600">
                    {Math.round((p.amountK ?? 0) / 10).toLocaleString()}
                  </span>
                  <div
                    className="w-full max-w-10 rounded-t bg-emerald-500"
                    style={{ height: `${Math.max(2, h * 0.75)}%` }}
                  />
                  <span className="mt-1 text-[11px] text-stone-500">{p.year}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {shownTargets.length > 0 && (
        <div className="mt-6">
          <h3 className="m-0 text-[15px] font-bold text-stone-800">
            計画で掲げている目標
          </h3>
          <div className="mt-2">
            <table className="w-full table-fixed border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-left text-xs text-stone-500">
                  <th className="w-[38%] py-1.5 pr-2 font-medium">対象・指標</th>
                  <th className="py-1.5 pr-2 text-right font-medium">現状</th>
                  <th className="py-1.5 text-right font-medium">目標</th>
                </tr>
              </thead>
              <tbody>
                {shownTargets.map((t, i) => (
                  <tr key={i} className="border-b border-stone-100">
                    <td className="py-2 pr-2 text-stone-800">
                      {t.scope}・{t.indicator}
                    </td>
                    <td className="py-2 pr-2 text-right tabular-nums text-stone-700">
                      {fmtTarget(t.current, t.unit)}
                      {t.currentYear && (
                        <span className="block text-[11px] text-stone-400">{t.currentYear}</span>
                      )}
                    </td>
                    <td className="py-2 text-right tabular-nums text-stone-700">
                      {fmtTarget(t.target, t.unit)}
                      {t.targetYear && (
                        <span className="block text-[11px] text-stone-400">{t.targetYear}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {plan.trendNotes.length > 0 && (
        <div className="mt-6">
          <h3 className="m-0 text-[15px] font-bold text-stone-800">
            計画書に書かれている被害の傾向
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-stone-700">
            {plan.trendNotes.map((n, i) => (
              <li key={i}>
                <span className="font-semibold text-stone-800">{n.species}</span>
                ：{n.note}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasBearRow && bearCount365d > 0 && (
        <p className="mt-4 text-sm text-stone-600">
          クマについては、{muni}のページの地図と出没データ（直近 1 年{" "}
          {bearCount365d.toLocaleString()} 件）もあわせてご覧ください。
        </p>
      )}

      <p className="mt-5 flex items-start gap-1.5 text-xs leading-relaxed text-stone-500">
        <FileText size={13} aria-hidden className="mt-0.5 shrink-0" />
        <span>
          出典：
          <a
            href={plan.sourceUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-emerald-800"
          >
            {plan.planTitle ?? `${muni}鳥獣被害防止計画`}
            {plan.createdFY ? `（${plan.createdFY}作成）` : ""}
          </a>
          。金額は千円単位の原本を万円に換算しています。
          {plan.hasDiscrepancy
            ? "計画書の中で表によって数値が異なる箇所は、それぞれの表の値をそのまま載せています。"
            : ""}
          {plan.checkedAt ? `原本との照合 ${plan.checkedAt}。` : ""}
        </span>
      </p>

      <div className="mt-5 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <p className="m-0 text-sm font-bold text-stone-800">
          {muni}のご担当者の方へ
        </p>
        <p className="mt-1 mb-0 text-[13px] leading-relaxed text-stone-600">
          この計画をもとに、被害や出没が集中している地区・時期の分析を、
          {muni}向けに作成できます。
        </p>
        <a
          href={wildlifeDsUrl("kumawatch", "damage-plan")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 rounded-full border border-emerald-600 px-4 py-1.5 text-[13px] font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          地域の分析について相談する ↗
        </a>
        <p className="mt-3 mb-0 text-[13px] text-stone-600">
          <a
            href={SAMPLE_REPORT.href}
            target="_blank"
            rel="noopener"
            className="font-semibold text-emerald-800 underline underline-offset-2"
          >
            分析レポートの見本（{SAMPLE_REPORT.muni}）を見る
          </a>
        </p>
      </div>
    </section>
  );
}

function fmtTarget(v: number | null, unit: string): string {
  if (v == null) return "—";
  if (unit === "千円") return formatAmountK(v);
  if (unit === "a") return formatAreaA(v);
  return `${v.toLocaleString()}${unit}`;
}

function toHalf(s: string): string {
  return s.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
}
