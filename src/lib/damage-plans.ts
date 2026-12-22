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
import tottori from "@/data/damage-plans/31.json";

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

const ALL: DamagePlan[] = [...(tottori as DamagePlan[])];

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
