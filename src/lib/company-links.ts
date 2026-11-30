/**
 * 運営会社サイトへのリンク。
 *
 * 法人向けの案内 (野生動物対策のデータサイエンス) は会社サイトのページに一本化し、
 * くまウォッチ側には説明を持たない (2 か所を直す手間と内容のずれを避けるため)。
 * /for-gov は印刷物の QR の受け皿として残すが、サイト内からは案内しない。
 *
 * utm_source / utm_content は会社サイト側のアクセス解析で、
 * くまウォッチのどこから来たかを見分けるため。
 */
const WILDLIFE_DS_BASE = "https://www.research-coordinate.co.jp/animal";

export function wildlifeDsUrl(
  source: "kumawatch" | "line",
  content?: string,
): string {
  const q = new URLSearchParams({ utm_source: source });
  if (content) q.set("utm_content", content);
  return `${WILDLIFE_DS_BASE}?${q.toString()}#wildlife`;
}
