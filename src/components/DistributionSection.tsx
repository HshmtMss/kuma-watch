import Image from "next/image";
import { GovSection } from "@/components/DamagePlanPanel";
import type { Distribution } from "@/lib/damage-plans";

/**
 * 生息域の広がり (環境省 自然環境保全基礎調査)。
 * 約 5km 区画のうち生息が確認された区画の数を、調査年ごとに並べる。
 * 区画の数は分布の広がりの目安で、個体数ではないことを必ず添える。
 */
const NOTES: Record<string, string> = {
  ニホンジカ: "2003 年より後の区画データは公開されていません（環境省の公表は図のみ）。",
  イノシシ: "1978 年は約 10km 区画の調査しかないため、比べていません。",
  ツキノワグマ: "2018 年は 2010〜2017 年度の情報を積み上げた値で、1 回の調査より広めに出ます。",
  ヒグマ: "2018 年は 2010〜2017 年度の情報を積み上げた値で、1 回の調査より広めに出ます。",
};

export default function DistributionSection({
  dist,
  muni,
}: {
  dist: Distribution;
  muni: string;
}) {
  const total = dist.totalCells5km;
  const rows = Object.entries(dist.bySpecies).filter(([, pts]) => pts.length > 0);
  if (!rows.length) return null;
  return (
    <GovSection id="distribution" title="生息域の広がり">
      <p className="m-0 text-[15px] leading-relaxed text-slate-700">
        環境省の調査をもとに、{muni}にかかる約 5km 四方の区画（{total} 区画）のうち、
        生息が確認された区画の数を調査年ごとに数えました。
      </p>
      <ul className="mt-4 space-y-4">
        {rows.map(([sp, pts]) => {
          const last = pts[pts.length - 1];
          return (
            <li key={sp}>
              <p className="m-0 text-sm font-bold text-slate-800">{sp}</p>
              <div className="mt-1.5 flex flex-wrap items-end gap-3">
                {pts.map((p) => (
                  <div key={p.year} className="w-16 text-center">
                    <div className="mx-auto flex h-16 w-8 items-end rounded bg-slate-100">
                      <div
                        className="w-8 rounded bg-sky-700"
                        style={{ height: `${Math.max(4, (p.presentCells5km / total) * 100)}%` }}
                      />
                    </div>
                    <p className="m-0 mt-1 text-xs tabular-nums text-slate-700">
                      {p.presentCells5km}/{total}
                    </p>
                    <p className="m-0 text-[11px] text-slate-500">{p.year}年</p>
                  </div>
                ))}
                <p className="m-0 mb-5 text-sm text-slate-700">
                  {last.year}年は市内の約 {Math.round((last.presentCells5km / total) * 100)}%
                </p>
              </div>
              {NOTES[sp] && <p className="m-0 mt-1 text-xs text-slate-500">{NOTES[sp]}</p>}
              {dist.maps[sp] && (
                <Image
                  src={dist.maps[sp]}
                  alt={`${sp}の生息が確認された区画（最も古い調査と最新の調査）`}
                  width={1320}
                  height={429}
                  className="mt-3 h-auto w-full rounded-lg border border-slate-100"
                />
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 mb-0 text-xs leading-relaxed text-slate-500">
        区画の数は分布の広がりの目安で、個体数や密度ではありません。「情報がない」区画は
        「いない」という意味ではありません。調査回によって調べ方が異なり、市境付近では
        1 区画程度ずれることがあります。
      </p>
      <details className="mt-2 text-xs leading-relaxed text-slate-500">
        <summary className="cursor-pointer font-semibold text-slate-600">出典</summary>
        <p className="mt-1 mb-0">
        {dist.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "、"}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
              {s.title}
            </a>
          </span>
        ))}
        </p>
      </details>
    </GovSection>
  );
}
