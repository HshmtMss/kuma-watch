import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { notFound } from "next/navigation";
import DirectorySearch from "@/components/DirectorySearch";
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
  title: "野生動物対策にデータサイエンスを｜市町村別の無料分析｜自治体の方へ",
  description:
    "各市町村が公表している鳥獣被害防止計画に沿って、被害額・目標・傾向の要点と、シカ・イノシシ・クマの生息域の広がりやクマの出没記録など既存のデータを合わせた無料の分析です。自治体と連携した、より詳しい地域特化型分析のご相談も受け付けています。",
  alternates: { canonical: "https://kuma-watch.jp/for-gov/wildlife" },
};

/** 無料分析 → 連携による地域特化型分析 → クマ以外の野生動物へ。 */
const STEPS = [
  {
    title: "まずは無料分析をご覧ください",
    body: "公表されている計画書、環境省の生息域の調査、くまウォッチが集めたクマの出没記録でまとめた分析です。地区ごとの細かな状況までは、まだ分かりません。",
  },
  {
    title: "連携により、地域に特化した詳しい分析へ",
    body: "地区ごとの被害・捕獲・出没の記録などをご提供いただくことで、被害や出没が集中する地区や時期まで踏み込んだ、より具体的な「地域特化型分析」をご提供いたします。",
  },
  {
    title: "クマ以外の野生動物にも",
    body: "現在、いつ・どこに出ているかまで分析できているのはクマのみです（シカ・イノシシは生息域の広がりまで）。連携によってデータを取得できれば、シカ・イノシシ・サルなど、クマ以外の野生動物の対策にもデータサイエンスを活用いただけます。",
  },
];

/**
 * 無料分析と、連携後の地域特化型分析で「分析できること」の比較 (✓/－ の表)。
 * 分析の流れ (現状を知る → 原因を探る → 対策を考える → 効果を確かめる) で区切る。
 */
const COMPARE: { group: string; rows: { q: string; free: boolean }[] }[] = [
  {
    group: "現状を知る",
    rows: [
      { q: "市町村全体の被害額と、計画の目標", free: true },
      { q: "シカ・イノシシ・クマの生息域の広がり", free: true },
      { q: "クマの出没の時期と場所", free: true },
      { q: "動物ごとの被害・出没を、地区単位で地図に", free: false },
    ],
  },
  {
    group: "原因を探る",
    rows: [
      { q: "被害が集中する地区と、動物の侵入経路", free: false },
      { q: "放任果樹・耕作放棄地など、出没を招く要因との関係", free: false },
    ],
  },
  {
    group: "対策を考える",
    rows: [
      { q: "出没や被害が起きやすい時期・場所の予測", free: false },
      { q: "注意喚起や見回りを優先する地区・時期", free: false },
      { q: "少ない人数で捕れる、わなの配置", free: false },
    ],
  },
  {
    group: "効果を確かめる",
    rows: [
      { q: "柵・わな・緩衝帯の効果（設置の前後の比較）", free: false },
      { q: "計画の目標の進み具合と、次の計画の目標値", free: false },
    ],
  },
];

function CompareFigure() {
  const yes = (
    <Check size={18} strokeWidth={3} className="mx-auto text-sky-800" aria-label="分析できる" />
  );
  const no = <Minus size={16} className="mx-auto text-slate-300" aria-label="分析できない" />;
  return (
    <table className="mt-4 w-full table-fixed border-collapse text-sm">
      <thead>
        <tr className="text-[11px] leading-tight">
          <th className="pb-2 pl-2 text-left font-semibold text-slate-500">分析できること</th>
          <th className="w-[4.5rem] pb-2 font-semibold text-slate-500">
            いまの
            <br />
            無料分析
          </th>
          <th className="w-[4.5rem] rounded-t-lg bg-sky-800 px-1 pt-1.5 pb-2 font-bold text-white">
            地域特化型
            <br />
            分析
          </th>
        </tr>
      </thead>
      {COMPARE.map((g, gi) => (
        <tbody key={g.group}>
          <tr className="border-t border-slate-200">
            <th
              colSpan={2}
              className="bg-slate-50 py-1.5 pl-2 text-left text-xs font-bold tracking-wide text-sky-800"
            >
              {g.group}
            </th>
            <td className="bg-sky-100/70" />
          </tr>
          {g.rows.map((r, i) => {
            const last = gi === COMPARE.length - 1 && i === g.rows.length - 1;
            return (
              <tr key={r.q} className="border-t border-slate-200">
                <td className="py-2.5 pr-2 pl-2 leading-snug text-slate-800">{r.q}</td>
                <td className="py-2.5">{r.free ? yes : no}</td>
                <td className={`bg-sky-50 py-2.5 ${last ? "rounded-b-lg" : ""}`}>{yes}</td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}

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
      title="野生動物対策に、データサイエンスを導入しませんか"
      lead={`くまウォッチでは、各市町村が公表している鳥獣被害防止計画をもとに被害の状況と対策の目標を整理し、シカ・イノシシ・クマの生息域の広がりと、クマの出没記録を重ね合わせた分析を、市町村ごとに無料で公開しております（現在${munis.length}市町村）。計画書の数字は、すべて原本と照合しております。`}
    >
      <div className="not-prose -mt-3 mb-6">
        <p className="mb-2 text-sm font-bold text-slate-800">ご自身の自治体の分析を探す</p>
        <DirectorySearch
          items={munis.map((m) => ({ label: m.muni, sub: m.pref, href: govWildlifeHref(m.pref, m.muni) }))}
          placeholder="市町村名を入力（例：鹿沼市）"
          limit={15}
        />
      </div>

      <section className="not-prose rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="gov-h m-0 text-base font-bold text-slate-900">
          自治体との連携による「地域特化型分析」
        </h2>
        <CompareFigure />
        <ol className="mt-5 space-y-4">
          {STEPS.map((st, i) => (
            <li key={st.title} className="flex gap-3">
              <span
                aria-hidden
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  i === 0 ? "border border-slate-300 text-slate-600" : "bg-sky-800 text-white"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <p className="m-0 text-[15px] font-bold text-slate-900">{st.title}</p>
                <p className="m-0 mt-1 text-sm leading-relaxed text-slate-700">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 mb-0 text-[13px] leading-relaxed text-slate-500">
          本取り組みは、リサーチコーディネート株式会社「野生動物対策のデータサイエンス」事業の一環です。獣医師とデータ分析の専門チームが、分析から対策の実行までご支援いたします。
        </p>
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
        ご自身の自治体はもちろん、近隣や他地域の自治体の分析も、ぜひご覧ください。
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
          計画書がインターネット上で公開されていない市町村や、原本を確認できていない市町村は、まだ掲載しておりません。計画書をご提供いただければ、同じ形式で分析いたします。お気軽にお問い合わせください。
        </p>
        <a
          href={wildlifeDsUrl("kumawatch", "gov-wildlife-missing")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center rounded-full border border-slate-900 bg-white px-5 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50"
        >
          お問い合わせ ↗
        </a>
      </section>
    </PageShell>
  );
}
