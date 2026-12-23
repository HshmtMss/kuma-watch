import type { ReactNode } from "react";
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
  namedSpeciesTotals,
  SAMPLE_REPORT,
  type DamagePlan,
} from "@/lib/damage-plans";

/**
 * 自治体向けページ (/for-gov/wildlife/{県}/{市}) の本体: 鳥獣被害防止計画の要点。
 *
 * 中身は、その自治体自身が公表している鳥獣被害防止計画の要点だけ。
 * 数字は計画書どおりに出し、必ず出典 (計画書 PDF) を添える。足し算などで新しい数字は作らない。
 * 目標は「計画で掲げた目標」として並べるだけで、達成・未達の評価はしない。
 * 2026-12-23 見やすさの改修: 冒頭に要点 3 つ + 目次、区切りごとに別カード、出典は折りたたみ。
 * 住民向けページと見分けがつくよう、色は紺 (slate/sky) にしている。
 */
export default function DamagePlanPanel({
  plan,
  muni,
  bearCount365d,
  extraToc = [],
}: {
  plan: DamagePlan;
  muni: string;
  bearCount365d: number;
  /** ページ側で後ろに足す区切り (生息域・近隣) の目次。 */
  extraToc?: { id: string; label: string }[];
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

  const top = namedSpeciesTotals(plan)[0] ?? null;
  // 要点の「目標」は被害金額のまとめ行 (全体・合計) があるときだけ。
  const moneyTarget =
    shownTargets.find((t) => t.unit === "千円" && /全体|合計/.test(t.scope) && t.target != null) ??
    null;
  const notes = [
    plan.status === "joint" && otherMembers(plan).length
      ? `この計画は${otherMembers(plan).join("・")}と共同で作られています。`
      : "",
    isAreaWideJoint(plan)
      ? `被害の数字は${areaWideLabel(plan)}の値で、${plan.muni}だけの内訳は計画書にありません。`
      : "",
    isPlanExpired(plan, jstToday())
      ? "この計画の期間は終わっていますが、新しい計画が公開されていないため、公開されている最新版を載せています。"
      : "",
  ].filter(Boolean);

  const toc = [
    rows.length > 0 && { id: "damage", label: "動物ごとの被害" },
    trendPoints.length >= 2 && { id: "trend", label: "推移" },
    shownTargets.length > 0 && { id: "targets", label: "目標" },
    plan.trendNotes.length > 0 && { id: "notes", label: "被害の傾向" },
    ...extraToc,
  ].filter(Boolean) as { id: string; label: string }[];

  return (
    <div className="not-prose">
      <p className="text-[15px] leading-relaxed text-slate-700">
        {muni}が公表している「{plan.planTitle ?? "鳥獣被害防止計画"}」
        {plan.period ? `（計画期間 ${plan.period}）` : ""}
        の要点を、原本の数字のまま整理しました。
      </p>
      {notes.length > 0 && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{notes.join("")}</p>
      )}

      {/* 要点 3 つ。数字は計画書の値そのまま (足し算などで新しい数字を作らない)。 */}
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        <SummaryTile
          label={`${damageLabel(plan)}被害の合計${d?.year ? `（${d.year}）` : ""}`}
          value={d?.totalAmountK != null ? formatAmountK(d.totalAmountK) : "記載なし"}
          sub={d?.totalAreaA != null ? `被害面積 ${formatAreaA(d.totalAreaA)}` : undefined}
        />
        <SummaryTile
          label="被害額が最も多い動物"
          value={top ? top.species : "—"}
          sub={top ? formatAmountK(top.amountK) : undefined}
        />
        {moneyTarget ? (
          <SummaryTile
            label={`計画の目標${moneyTarget.targetYear ? `（${moneyTarget.targetYear}）` : ""}`}
            value={fmtTarget(moneyTarget.target, moneyTarget.unit)}
            sub={`現状 ${fmtTarget(moneyTarget.current, moneyTarget.unit)} から`}
          />
        ) : (
          <SummaryTile label="計画期間" value={plan.period ?? "記載なし"} small />
        )}
      </dl>

      <GovConsultBox muni={muni} compact />

      {toc.length > 1 && (
        <nav aria-label="このページの目次" className="mt-6 flex flex-wrap gap-2">
          {toc.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[13px] font-semibold text-slate-700 hover:border-sky-700 hover:text-sky-800"
            >
              {t.label}
            </a>
          ))}
        </nav>
      )}

      {rows.length > 0 && (
        <GovSection id="damage" title={`動物ごとの被害額${d?.year ? `（${d.year}）` : ""}`}>
          <ul className="space-y-2.5">
            {rows.map((r) => (
              <li key={r.species + (r.crops ?? "")}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-slate-800">
                    {r.species}
                    {r.crops && (
                      <span className="ml-1.5 text-xs font-normal text-slate-500">{r.crops}</span>
                    )}
                  </span>
                  <span className="shrink-0 tabular-nums text-slate-700">
                    {formatAmountK(r.amountK!)}
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-sky-700"
                    style={{ width: `${Math.max(2, ((r.amountK ?? 0) / maxAmount) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {zeroOrUnknown.length > 0 && (
            <p className="mt-3 text-xs text-slate-500">
              被害額の記載がない・0 円の動物: {zeroOrUnknown.map((r) => r.species).join("、")}
            </p>
          )}
        </GovSection>
      )}

      {trendPoints.length >= 2 && (
        <GovSection
          id="trend"
          title={`被害額の推移（${trend!.species === "全体" ? "全体" : trend!.species}）`}
          note="単位 万円"
        >
          <div className="flex h-40 items-end gap-2">
            {trendPoints.map((p) => {
              const h = trendMax > 0 ? ((p.amountK ?? 0) / trendMax) * 100 : 0;
              return (
                <div key={p.year} className="flex h-full flex-1 flex-col items-center justify-end">
                  <span className="mb-1 text-[11px] tabular-nums text-slate-600">
                    {Math.round((p.amountK ?? 0) / 10).toLocaleString()}
                  </span>
                  <div
                    className="w-full max-w-12 rounded-t bg-sky-700"
                    style={{ height: `${Math.max(2, h * 0.75)}%` }}
                  />
                  <span className="mt-1 text-[11px] text-slate-500">{p.year}</span>
                </div>
              );
            })}
          </div>
        </GovSection>
      )}

      {shownTargets.length > 0 && (
        <GovSection id="targets" title="計画で掲げている目標">
          <table className="w-full table-fixed border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                <th className="w-[38%] py-1.5 pr-2 font-medium">対象・指標</th>
                <th className="py-1.5 pr-2 text-right font-medium">現状</th>
                <th className="py-1.5 text-right font-medium">目標</th>
              </tr>
            </thead>
            <tbody>
              {shownTargets.map((t, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-2 pr-2 text-slate-800">
                    {t.scope}・{t.indicator}
                  </td>
                  <td className="py-2 pr-2 text-right tabular-nums text-slate-700">
                    {fmtTarget(t.current, t.unit)}
                    {t.currentYear && (
                      <span className="block text-[11px] text-slate-400">{t.currentYear}</span>
                    )}
                  </td>
                  <td className="py-2 text-right tabular-nums text-slate-700">
                    {fmtTarget(t.target, t.unit)}
                    {t.targetYear && (
                      <span className="block text-[11px] text-slate-400">{t.targetYear}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GovSection>
      )}

      {plan.trendNotes.length > 0 && (
        <GovSection id="notes" title="計画書に書かれている被害の傾向">
          <dl className="space-y-3 text-sm leading-relaxed">
            {plan.trendNotes.map((n, i) => (
              <div key={i}>
                <dt className="font-bold text-slate-800">{n.species}</dt>
                <dd className="m-0 text-slate-700">{n.note}</dd>
              </div>
            ))}
          </dl>
          {hasBearRow && bearCount365d > 0 && (
            <p className="mt-4 text-sm text-slate-600">
              クマについては、{muni}の出没データ（直近 1 年 {bearCount365d.toLocaleString()} 件）も
              あわせてご覧ください。
            </p>
          )}
        </GovSection>
      )}

      <details className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 font-semibold text-slate-700">
          <FileText size={13} aria-hidden />
          出典と注記
        </summary>
        <p className="mt-2 mb-0">
          出典：
          <a
            href={plan.sourceUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sky-800"
          >
            {plan.planTitle ?? `${muni}鳥獣被害防止計画`}
            {plan.createdFY ? `（${plan.createdFY}作成）` : ""}
          </a>
          。金額は千円単位の原本を万円に換算しています。
          {plan.hasDiscrepancy
            ? "計画書の中で表によって数値が異なる箇所は、それぞれの表の値をそのまま載せています。"
            : ""}
          {plan.checkedAt ? `原本との照合 ${plan.checkedAt}。` : ""}
        </p>
      </details>
    </div>
  );
}

/** 自治体向けページの 1 区切り (白いカード・紺の見出し)。 */
export function GovSection({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="not-prose mt-6 scroll-mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="gov-h m-0 flex items-baseline justify-between gap-2 border-l-4 border-sky-800 pl-3 text-lg font-bold text-slate-900">
        {title}
        {note && <span className="text-xs font-normal text-slate-500">{note}</span>}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function SummaryTile({
  label,
  value,
  sub,
  small,
}: {
  label: string;
  value: string;
  sub?: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <dt className="text-xs font-semibold text-slate-500">{label}</dt>
      <dd className={`m-0 mt-1 font-bold text-slate-900 ${small ? "text-base" : "text-2xl"}`}>{value}</dd>
      {sub && <dd className="m-0 mt-0.5 text-xs text-slate-500">{sub}</dd>}
    </div>
  );
}

/** 相談の案内 (見本レポート + 相談先)。冒頭は compact、末尾は大きく。 */
export function GovConsultBox({ muni, compact }: { muni: string; compact?: boolean }) {
  if (compact) {
    return (
      <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-[13px] leading-relaxed text-slate-700">
        この計画をもとに、被害や出没が集中する地区・時期の分析を{muni}向けにお作りできます。
        <a
          href={SAMPLE_REPORT.href}
          target="_blank"
          rel="noopener"
          className="ml-1 font-semibold text-sky-800 underline underline-offset-2"
        >
          見本（{SAMPLE_REPORT.muni}）を見る
        </a>
      </p>
    );
  }
  return (
    <section className="mt-8 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
      <h2 className="gov-h m-0 text-lg font-bold text-white">{muni}のご担当者の方へ</h2>
      <p className="mt-2 mb-0 text-sm leading-relaxed text-slate-200">
        この計画とクマの出没データをもとに、被害や出没が集中している地区・時期の分析を、
        {muni}向けのレポートとしてお作りできます。獣医師とデータ分析のチームが対応します。
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={wildlifeDsUrl("kumawatch", "damage-plan")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-bold text-slate-900 hover:bg-sky-50"
        >
          地域の分析について相談する ↗
        </a>
        <a
          href={SAMPLE_REPORT.href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center rounded-full border border-slate-500 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          レポートの見本（{SAMPLE_REPORT.muni}）
        </a>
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
