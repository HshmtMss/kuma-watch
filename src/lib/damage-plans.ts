/**
 * 市町村の「鳥獣被害防止計画」(鳥獣被害防止特措法・別記様式第1号) を構造化したデータ。
 *
 * ねらい: 市町村ページで、その自治体自身が公表している被害の現状・目標を
 * 原本どおりに 1 枚に整理して見せる。自治体の担当者にとっては「うちのことが
 * まとまっている」入口になり、詳しい分析の相談につながる。
 *
 * データの不変条件:
 *   - 数値は計画書の表から原文どおり。合算・按分・推測はしない (無い値は null)。
 *   - 金額は千円、面積は a (アール) に統一。換算した場合は extractNotes に記録。
 *   - すべての数値に PDF のページ番号を持たせ、出典リンクを必ず表示する。
 *   - scripts/check-damage-plans.ts の自動チェックと人の確認を通ったものだけ
 *     verified: true にし、画面には verified のものだけを出す。
 *
 * データは src/data/damage-plans/<都道府県コード>.json に都道府県ごとに置く。
 */
import iwate from "@/data/damage-plans/03.json";
import akita from "@/data/damage-plans/05.json";
import tottori from "@/data/damage-plans/31.json";
import { DISTRIBUTION_ROWS } from "@/data/damage-plans/distribution";
import DISTRIBUTION_SOURCES from "@/data/damage-plans/distribution/sources.json";
import { JAPAN_MUNICIPALITIES } from "@/data/japan-municipalities";

export type DamageRow = {
  species: string;
  crops: string | null;
  areaA: number | null;
  amountK: number | null;
  page: number | null;
};

export type TrendSeries = {
  species: string;
  points: { year: string; amountK: number | null; areaA: number | null }[];
  page: number | null;
};

export type PlanTarget = {
  scope: string;
  indicator: string;
  current: number | null;
  currentYear: string | null;
  target: number | null;
  targetYear: string | null;
  unit: string;
  page: number | null;
};

export type DamagePlan = {
  cityCode: string;
  muni: string;
  status: "single" | "joint" | "not_found";
  jointWith?: string[];
  planTitle: string | null;
  sourceUrl: string | null;
  sourcePage?: string | null;
  createdFY: string | null;
  period: string | null;
  targetSpecies: string[];
  damage: {
    year: string | null;
    rows: DamageRow[];
    totalAmountK: number | null;
    totalAreaA: number | null;
    page: number | null;
  } | null;
  trend: TrendSeries[];
  targets: PlanTarget[];
  capturePlan: {
    species: string;
    points: { year: string; heads: number | null }[];
    page: number | null;
  }[];
  trendNotes: { species: string; note: string; page: number | null }[];
  issues: { note: string; page: number | null }[];
  extractNotes?: string;
  /** 計画書の中で表どうしの数字が食い違う (原本の転記ずれ)。画面に注記を出す。 */
  hasDiscrepancy?: boolean;
  /** 自動チェックと人の確認を通ったか。false/未設定のものは表示しない。 */
  verified?: boolean;
  /** 原本と照合した日 (YYYY-MM-DD)。 */
  checkedAt?: string;
};

// 都道府県を足すときは、ここに import を 1 行足す。
const ALL: DamagePlan[] = [
  ...(iwate as DamagePlan[]),
  ...(akita as DamagePlan[]),
  ...(tottori as DamagePlan[]),
];

const BY_CODE = new Map(ALL.map((p) => [p.cityCode, p]));

/** 表示してよい (verified な) 計画だけを返す。 */
export function getDamagePlan(cityCode: string | undefined): DamagePlan | null {
  if (!cityCode) return null;
  const p = BY_CODE.get(cityCode);
  if (!p || !p.verified || p.status === "not_found" || !p.sourceUrl) return null;
  return p;
}

export function allDamagePlans(): DamagePlan[] {
  return ALL;
}

/**
 * 千円 → 「◯万円」表記。100 万円以上は万円単位に丸め、丸めた時は「約」を付ける。
 * 1 万円未満は千円のまま出す (丸めで 0 にしない)。
 */
export function formatAmountK(k: number): string {
  if (k < 10) return `${k.toLocaleString()}千円`;
  const man = k / 10;
  if (man >= 100) {
    const r = Math.round(man);
    return `${r === man ? "" : "約"}${r.toLocaleString()}万円`;
  }
  return `${man.toLocaleString(undefined, { maximumFractionDigits: 1 })}万円`;
}

/** a (アール) → 表示。100a 以上は ha で出す。 */
export function formatAreaA(a: number): string {
  if (a >= 100) {
    return `${(a / 100).toLocaleString(undefined, { maximumFractionDigits: 1 })}ha`;
  }
  return `${a.toLocaleString()}a`;
}

// ─── 生息域の広がり (環境省 自然環境保全基礎調査、約 5km 区画) ───
// 調査回ごとに区画の大きさ・調べ方が違うので、約 5km 区画どうしだけを持つ。

export type Distribution = {
  cityCode: string;
  totalCells5km: number;
  bySpecies: Record<string, { year: string; presentCells5km: number }[]>;
  sources: { title: string; url: string }[];
  maps: Record<string, string>;
};

// 地図画像を用意してある市町村 (public/damage-plans/maps/)。
const DISTRIBUTION_MAPS: Record<string, Record<string, string>> = {
  "31201": {
    ニホンジカ: "/damage-plans/maps/31201-deer.png",
    ツキノワグマ: "/damage-plans/maps/31201-bear.png",
  },
};

const DISTRIBUTIONS = new Map<string, Distribution>(
  DISTRIBUTION_ROWS.map((d) => [
    d.cityCode,
    {
      ...d,
      sources: DISTRIBUTION_SOURCES as { title: string; url: string }[],
      maps: DISTRIBUTION_MAPS[d.cityCode] ?? {},
    },
  ]),
);

export function getDistribution(cityCode: string | undefined): Distribution | null {
  return (cityCode && DISTRIBUTIONS.get(cityCode)) || null;
}

/** 動物ごとの被害額 (同じ動物の行は合算)。多い順。 */
export function speciesTotals(plan: DamagePlan): { species: string; amountK: number }[] {
  const m = new Map<string, number>();
  for (const r of plan.damage?.rows ?? []) {
    if (r.amountK == null || r.amountK <= 0) continue;
    m.set(r.species, (m.get(r.species) ?? 0) + r.amountK);
  }
  return [...m.entries()]
    .map(([species, amountK]) => ({ species, amountK }))
    .sort((a, b) => b.amountK - a.amountK);
}

/** 「ツキノワグマ」は濁音、「アナグマ」はクマではない。 */
export function isBearSpecies(s: string): boolean {
  return /クマ|グマ|熊/.test(s) && !/アナグマ/.test(s);
}

/** 公開している見本レポート (問い合わせの参考に見せる)。 */
export const SAMPLE_REPORT = {
  href: "/reports/sample-31201.html",
  muni: "鳥取市",
};

/** 同じ都道府県で、中心から maxKm 以内の市町村の計画 (近い順。順位ではない)。 */
export function neighborPlans(
  cityCode: string,
  maxKm = 35,
): { plan: DamagePlan; km: number }[] {
  const self = JAPAN_MUNICIPALITIES.find((m) => m.cityCode === cityCode);
  if (!self) return [];
  const out: { plan: DamagePlan; km: number }[] = [];
  for (const p of ALL) {
    if (!p.verified || p.status === "not_found" || p.cityCode === cityCode) continue;
    const m = JAPAN_MUNICIPALITIES.find((x) => x.cityCode === p.cityCode);
    if (!m || m.prefName !== self.prefName) continue;
    const km = haversineKm(self, m);
    if (km <= maxKm) out.push({ plan: p, km });
  }
  return out.sort((a, b) => a.km - b.km);
}

function haversineKm(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const x =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** 計画がある (表示してよい) 市町村のマスター項目。自治体向けページの静的生成に使う。 */
export function verifiedPlanMunis(): { pref: string; muni: string; cityCode: string }[] {
  return ALL.filter((p) => p.verified && p.status !== "not_found" && p.sourceUrl)
    .map((p) => JAPAN_MUNICIPALITIES.find((m) => m.cityCode === p.cityCode))
    .filter((m): m is NonNullable<typeof m> => !!m)
    .map((m) => ({ pref: m.prefName, muni: m.cityName, cityCode: m.cityCode }));
}
