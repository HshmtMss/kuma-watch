import Link from "next/link";
import { Building2 } from "lucide-react";
import { wildlifeDsUrl } from "@/lib/company-links";

/**
 * 市町村ページに置く「自治体ご担当者の方へ」の導線。
 *
 * 市町村ページは住民がクマの出没を確かめる場所なので、自治体向けの中身は置かない
 * (2026-12-23 に獣害の欄を外し、自治体向けは /for-gov/wildlife にまとめた)。
 * ここは目立たない 1 行の案内だけ。計画を照合済みの市町村は自治体向けのページへ、
 * それ以外は会社サイトの「野生動物対策のデータサイエンス」へつなぐ。
 */
export default function GovContactCta({
  muni,
  planHref,
}: {
  muni: string;
  planHref?: string;
}) {
  const cls =
    "font-semibold text-stone-700 underline decoration-stone-300 underline-offset-2 hover:text-emerald-800";
  return (
    <p className="not-prose my-6 flex items-start gap-2 border-t border-stone-200 pt-4 text-[13px] leading-relaxed text-stone-500">
      <Building2 size={15} aria-hidden className="mt-0.5 shrink-0 text-stone-400" />
      <span>
        {muni}のご担当者の方へ：
        {planHref ? (
          <Link href={planHref} className={cls}>
            野生動物の被害と対策計画のまとめ（自治体向け） →
          </Link>
        ) : (
          <a
            href={wildlifeDsUrl("kumawatch", "place")}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
          >
            野生動物対策のデータサイエンス ↗
          </a>
        )}
      </span>
    </p>
  );
}
