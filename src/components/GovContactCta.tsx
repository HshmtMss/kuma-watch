import { Building2 } from "lucide-react";
import { wildlifeDsUrl } from "@/lib/company-links";

/**
 * 市町村ページに置く「自治体ご担当者の方へ」の導線。
 *
 * 想定読者は住民ではなく、「◯◯市 クマ」で検索して着地した自治体の担当者。
 * 2026-11-30 から、行き先を /for-gov のフォームから会社サイトの
 * 「野生動物対策のデータサイエンス」に変えた。掲載内容の訂正依頼は実際には来ておらず、
 * 訂正は /about のお問い合わせ先で受けられるので、ここは相談の案内だけにする。
 *
 * 住民には不要な情報なので、目立たせない (色を敷かず枠線のみ・文字は小さめ)。
 */
export default function GovContactCta({ muni }: { pref?: string; muni: string }) {
  return (
    <aside className="not-prose my-6 rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <Building2
          size={18}
          aria-hidden
          className="mt-0.5 shrink-0 text-stone-400"
        />
        <div className="min-w-0">
          <h2 className="m-0 text-sm font-bold text-stone-800">
            {muni}のご担当者の方へ
          </h2>
          <p className="mt-1.5 mb-0 text-[13px] leading-relaxed text-stone-600">
            地域のクマ・野生動物対策を、データ分析からお手伝いします。
          </p>
          <a
            href={wildlifeDsUrl("kumawatch", "place")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 rounded-full border border-stone-300 px-4 py-1.5 text-[13px] font-semibold text-stone-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
          >
            野生動物対策のデータサイエンス ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
