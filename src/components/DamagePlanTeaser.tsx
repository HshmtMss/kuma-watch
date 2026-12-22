import Link from "next/link";
import {
  areaWideLabel,
  damageLabel,
  formatAmountK,
  isAreaWideJoint,
  speciesTotals,
  type DamagePlan,
} from "@/lib/damage-plans";

/**
 * 市町村ページ (住民・農家向け) に置く、獣害の短い案内。
 *
 * 市町村ページは「クマの出没を確かめる場所」なので、ここは
 * 「この地域で{damageLabel(plan)}の被害が多い動物」をひとことと小さな棒で見せるだけにする。
 * 計画の要点・生息域・近隣の計画は、別ページ (/place/{県}/{市}/wildlife) に置く。
 */
export default function DamagePlanTeaser({
  plan,
  pref,
  muni,
}: {
  plan: DamagePlan;
  pref: string;
  muni: string;
}) {
  // 「複合」「不明」「合算」は動物の名前ではない (どの動物か分けられない被害) ので、
  // 「多いのは〇〇」には入れない。詳しいページの表には原本どおり出る。
  const top = speciesTotals(plan)
    .filter((t) => !/複合|不明|区別|合算|その他/.test(t.species.normalize("NFKC")))
    // シカ・イノシシ・サル・クマのうち 2 種以上を 1 行にまとめた被害は、
    // どの動物が多いのか分からないので外す (詳しいページの表には原本どおり出る)。
    .filter((t) => [/シカ|ジカ/, /イノシシ/, /サル|ザル/, /クマ|グマ/].filter((re) => re.test(t.species.normalize("NFKC"))).length < 2)
    .slice(0, 3);
  if (top.length === 0) return null;
  const max = top[0].amountK;
  const d = plan.damage;
  const href = `/place/${encodeURIComponent(pref)}/${encodeURIComponent(muni)}/wildlife`;

  return (
    <section className="not-prose my-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
      <h2 className="m-0 text-base font-bold text-stone-900">
        {isAreaWideJoint(plan) ? `${muni}を含む地域` : muni}で{damageLabel(plan)}の被害が多い動物
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-700">
        {isAreaWideJoint(plan)
          ? `${muni}が加わる鳥獣被害防止計画によると、${areaWideLabel(plan)}で、`
          : `${muni}の鳥獣被害防止計画によると、`}
        {d?.year ? `${d.year}の` : ""}{damageLabel(plan)}の被害
        {d?.totalAmountK != null ? `は合計 ${formatAmountK(d.totalAmountK)}で、` : "が"}
        多いのは
        {/* 計画書には「ニホンジカ、カモシカ」のようなまとめた行がある。行の中は「・」、
            行どうしは「、」で区切って、何種の話か読み違えないようにする。 */}
        {top.map((t) => t.species.replace(/[、,，]/g, "・")).join("、")}です。
      </p>
      <ul className="mt-3 space-y-1.5">
        {top.map((t) => (
          <li key={t.species} className="flex items-center gap-3 text-sm">
            <span className="w-24 shrink-0 font-semibold text-stone-800">{t.species}</span>
            <span className="h-2 flex-1 rounded-full bg-stone-100">
              <span
                className="block h-2 rounded-full bg-emerald-600"
                style={{ width: `${Math.max(3, (t.amountK / max) * 100)}%` }}
              />
            </span>
            <span className="w-24 shrink-0 text-right tabular-nums text-stone-600">
              {formatAmountK(t.amountK)}
            </span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800 underline-offset-2 hover:underline"
      >
        被害の推移・生息域の変化・近隣の状況を見る →
      </Link>
    </section>
  );
}
