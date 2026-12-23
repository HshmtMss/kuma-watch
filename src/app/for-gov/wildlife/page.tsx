import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { wildlifeDsUrl } from "@/lib/company-links";
import { govWildlifeHref, verifiedPlanMunis } from "@/lib/damage-plans";
import { isDamagePlanReleased } from "@/lib/damage-plan-flag";

/**
 * 自治体向け「市町村別 野生動物の被害と対策計画」の入り口。
 *
 * 一般向けの市町村ページ (/place) からは自治体向けの中身を外し、ここにまとめる。
 * 原本と照合済みの市町村だけを県ごとに並べる。並びは市町村コード順 (被害の多い順にはしない)。
 *
 * 位置づけ: 公開されている計画書と既存データだけでまとめた「無料分析」。自治体の方に
 * 見てもらい、連携によるより詳しい「地域特化型分析」の相談を受けるのが目的。
 * 会社サイトからもリンクされる。見本レポートは完成形と誤解されるので出さない。
 */
export const metadata: Metadata = {
  title: "市町村別 野生動物被害の無料分析｜自治体の方へ",
  description:
    "各市町村が公表している鳥獣被害防止計画に沿って、被害額・目標・傾向の要点と、クマの出没記録・生息域の広がりなど既存のデータを合わせた無料の分析です。自治体と連携した、より詳しい地域特化型分析のご相談も受け付けています。",
  alternates: { canonical: "https://kuma-watch.jp/for-gov/wildlife" },
};

export default function GovWildlifeIndexPage() {
  if (!isDamagePlanReleased()) notFound();

  const munis = [...verifiedPlanMunis()].sort((a, b) => a.cityCode.localeCompare(b.cityCode));
  const byPref = new Map<string, typeof munis>();
  for (const m of munis) {
    const list = byPref.get(m.pref) ?? [];
    list.push(m);
    byPref.set(m.pref, list);
  }

  return (
    <PageShell
      eyebrow={
        <p className="mb-3">
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
            自治体の方へ
          </span>
        </p>
      }
      title="市町村別 野生動物被害の無料分析"
      lead={`各市町村が公表している鳥獣被害防止計画に沿って、被害額・目標・傾向の要点を整理し、くまウォッチが持つ既存のデータ（クマの出没記録・生息域の広がり）を合わせて分析しました。いまは${munis.length}市町村分です。計画書の数字はすべて原本と照合しています。`}
    >
      <section className="not-prose rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="gov-h m-0 text-base font-bold text-slate-900">この分析について</h2>
        <ul className="mt-3 space-y-2 pl-5 text-sm leading-relaxed text-slate-700 [list-style:disc]">
          <li>
            リサーチコーディネート株式会社の「野生動物対策のデータサイエンス」事業の一環として、自治体の方に見ていただくために無料で公開しています。
          </li>
          <li>
            使っているのは、公開されている計画書と既存のデータだけです。地区ごとの細かい状況までは分かりません。
          </li>
          <li>
            自治体と連携し、地区ごとの被害・捕獲・出没の記録などをお預かりできれば、地区や時期まで踏み込んだ、より具体的で詳しい「地域特化型分析」ができます。
          </li>
        </ul>
        <a
          href={wildlifeDsUrl("kumawatch", "gov-wildlife")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-bold text-white hover:bg-slate-800"
        >
          地域特化型分析について相談する ↗
        </a>
      </section>

      <h2 className="gov-h not-prose !mt-8 !mb-3 border-l-4 border-sky-800 pl-3 text-lg font-bold text-slate-900">
        都道府県から探す
      </h2>
      <p className="not-prose mb-3 text-sm leading-relaxed text-slate-600">
        ご自分の自治体だけでなく、近隣や他の地域の自治体の分析もご覧ください。
      </p>
      <div className="not-prose divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {[...byPref.entries()].map(([pref, list]) => (
          <details key={pref} className="group px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold text-slate-800">
              <span>{pref}</span>
              <span className="text-sm font-normal text-slate-500">
                {list.length}市町村 <span className="inline-block transition group-open:rotate-90">›</span>
              </span>
            </summary>
            <ul className="mt-3 flex flex-wrap gap-2">
              {list.map((m) => (
                <li key={m.cityCode}>
                  <Link
                    href={govWildlifeHref(m.pref, m.muni)}
                    className="inline-block rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-800 hover:border-sky-700 hover:bg-sky-50"
                  >
                    {m.muni}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <section className="not-prose mt-6 rounded-2xl bg-slate-100 p-5">
        <h2 className="gov-h m-0 text-base font-bold text-slate-900">
          ご自分の自治体が見つからない場合
        </h2>
        <p className="mt-2 mb-0 text-sm leading-relaxed text-slate-700">
          計画書がインターネット上で公開されていない、または原本を確認できていない市町村は、まだ載せていません。計画書をお送りいただければ、同じ形の分析をお作りします。お気軽にご連絡ください。
        </p>
        <a
          href={wildlifeDsUrl("kumawatch", "gov-wildlife-missing")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center rounded-full border border-slate-900 bg-white px-5 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50"
        >
          連絡する ↗
        </a>
      </section>
    </PageShell>
  );
}
