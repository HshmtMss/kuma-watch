import MiniSightingsMap from "@/components/MiniSightingsMap";
import { GovSection } from "@/components/DamagePlanPanel";
import type { PlaceRecord } from "@/lib/place-index";
import { jstDaysAgo, jstToday } from "@/lib/jst-date";
import { isApproximateLocation } from "@/lib/location-precision";

/**
 * 自治体向けページの「クマの出没（くまウォッチの記録から）」。
 * 既存データでここまで見える、という例として 2 つだけ出す:
 *   - 何月に多いか: 直近 3 年の出没記録を月 (1〜12 月) ごとに合計
 *   - どのあたりに多いか: 直近 1 年の出没地点の地図 (位置が分かるものだけ)
 * 地区名を件数順に並べる (順位付け) はしない。
 */
const YEARS = 3;
/** 地図に打つ点の上限 (ページが重くならないように新しい順に絞る)。 */
const MAP_LIMIT = 500;

export default function GovBearSection({
  muni,
  records,
  centerLat,
  centerLon,
  boundaryUrl,
  boundaryCode,
}: {
  muni: string;
  /** その市町村の全出没記録 (新しい順)。 */
  records: PlaceRecord[];
  centerLat: number;
  centerLon: number;
  boundaryUrl?: string;
  boundaryCode?: string;
}) {
  const today = jstToday();
  const from = jstDaysAgo(365 * YEARS);
  const from1y = jstDaysAgo(365);
  const inRange = records.filter((r) => r.date && r.date >= from && r.date <= today);
  if (inRange.length === 0) return null;

  const months = Array.from({ length: 12 }, (_, i) => ({ m: i + 1, n: 0 }));
  for (const r of inRange) {
    const m = Number(r.date.slice(5, 7));
    if (m >= 1 && m <= 12) months[m - 1].n++;
  }
  const max = Math.max(...months.map((x) => x.n));
  // 記録の集め始めは市町村ごとに違う (多くは 2025 年から)。期間は実際の最古の記録で書く。
  const oldest = inRange[inRange.length - 1].date;
  const fromLabel = `${Number(oldest.slice(0, 4))}年${Number(oldest.slice(5, 7))}月`;

  const mapRecords = inRange
    .filter((r) => r.date >= from1y && !isApproximateLocation(r))
    .slice(0, MAP_LIMIT);

  return (
    <GovSection id="bear" title="クマの出没（くまウォッチの記録から）">
      <p className="m-0 text-sm leading-relaxed text-slate-600">
        くまウォッチが集めている出没記録のうち、{muni}の分を整理しました。
      </p>

      <h3 className="gov-h3">何月に多いか</h3>
      <p className="mt-1 mb-0 text-xs text-slate-500">
        {fromLabel}以降の記録 {inRange.length.toLocaleString()} 件を、月ごとに合計した件数です（最長で直近{YEARS}年）。
      </p>
      <div
        className="mt-3 grid h-36 grid-cols-12 items-end gap-1"
        role="img"
        aria-label={`${muni}の月別の出没件数（直近${YEARS}年の合計）`}
      >
        {months.map((x) => (
          <div key={x.m} className="flex h-full flex-col items-center justify-end">
            <span className="mb-0.5 text-[10px] tabular-nums text-slate-600">{x.n > 0 ? x.n : ""}</span>
            <div
              className="w-full rounded-t bg-sky-700"
              style={{ height: max > 0 ? `${Math.max(x.n > 0 ? 3 : 0, (x.n / max) * 100)}%` : 0 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-12 gap-1 border-t border-slate-200 pt-1 text-center text-[10px] text-slate-500">
        {months.map((x) => (
          <span key={x.m}>{x.m}月</span>
        ))}
      </div>

      {mapRecords.length > 0 && (
        <>
          <h3 className="gov-h3">どのあたりに多いか</h3>
          <p className="mt-1 mb-0 text-xs text-slate-500">
            直近1年の出没地点です（位置が分かる {mapRecords.length.toLocaleString()} 件。赤は直近90日）。
          </p>
          <div className="mt-3">
            <MiniSightingsMap
              centerLat={centerLat}
              centerLon={centerLon}
              records={mapRecords}
              zoom={10}
              boundaryUrl={boundaryUrl}
              boundaryCode={boundaryCode}
            />
          </div>
        </>
      )}

      <p className="mt-4 mb-0 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
        出没記録は、自治体・県の公開情報や報道から集めたもので、すべての出没を網羅するものではありません。記録の集め始めは地域によって異なるため、年ごとの増減の比較には使っていません。
      </p>
    </GovSection>
  );
}
