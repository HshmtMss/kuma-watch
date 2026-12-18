import { ChartLine } from "lucide-react";
import { wildlifeDsUrl } from "@/lib/company-links";

/**
 * 野生動物全般の記事 (獣害対策・野生動物の保護) の末尾に置く、運営会社の取り組みの案内。
 *
 * 記事の読者は一般の人が中心なので、売り込みの文言は使わない。
 * 「この記事を書いている側は、ふだん何をしているか」を 1〜2 文で伝え、
 * 地域の対策を考える立場の人 (自治体・集落の役員など) が辿れるようにするだけ。
 * 目立たせない (枠線のみ・小さめの文字)。
 */
export default function WildlifeDsNote({ slug }: { slug: string }) {
  return (
    <aside className="not-prose my-8 rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <ChartLine
          size={18}
          aria-hidden
          className="mt-0.5 shrink-0 text-stone-400"
        />
        <div className="min-w-0">
          <p className="m-0 text-sm font-bold text-stone-800">
            データから野生動物との距離を考える
          </p>
          <p className="mt-1.5 mb-0 text-[13px] leading-relaxed text-stone-600">
            くまウォッチを運営する獣医師のチームは、出没や被害の記録を集めて読み解き、
            地域ごとの野生動物対策や保護の計画づくりに役立てる取り組みも行っています。
            地域で対策を考える立場の方は、取り組みの内容をご覧ください。
          </p>
          <a
            href={wildlifeDsUrl("kumawatch", `article-${slug}`)}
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
