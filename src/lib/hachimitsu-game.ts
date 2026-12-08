/**
 * 合言葉を体験で覚える「5分でできる、クマ対策ゲーム」(別リポジトリ・Firebase 配信)。
 * ?from= はゲーム側の記録で来た元を分けて数えるためのもの。
 */
export const HACHIMITSU_GAME_URL = "https://kuma-hachimitsu.web.app/";

export type HachimitsuGameFrom = "kumawatch-popup" | "kumawatch-learn";

export function hachimitsuGameUrl(from: HachimitsuGameFrom): string {
  return `${HACHIMITSU_GAME_URL}?from=${from}`;
}

/** ゲームを開く(layout 常設の HachimitsuGuide が全画面で表示する)。 */
export function openHachimitsuGame(from: HachimitsuGameFrom): void {
  window.dispatchEvent(
    new CustomEvent<HachimitsuGameFrom>("open-hachimitsu-game", { detail: from }),
  );
}
