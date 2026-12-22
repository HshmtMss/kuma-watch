/**
 * 市町村ページの「野生動物による農作物被害」欄 (鳥獣被害防止計画の要点) の公開フラグ。
 * 未設定 / "true" 以外はすべて OFF (フェイルセーフ)。
 */
export function isDamagePlanReleased(): boolean {
  return process.env.NEXT_PUBLIC_DAMAGE_PLAN === "true";
}
