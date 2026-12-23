import { GovSection } from "@/components/DamagePlanPanel";
import {
  formatAmountK,
  isBearSpecies,
  namedSpeciesTotals,
  type DamagePlan,
} from "@/lib/damage-plans";

/**
 * 「{市町村}のデータがあれば分かること」。
 * クマは出没の位置と日時が公表されているので地区・時期まで見られるが、ほかの動物は
 * 市全体の数字しか分からない。自治体の手元の記録をお預かりすれば何ができるかを、
 * その計画書に書かれた動物と課題に沿って示す (新しい数字は作らない)。
 */
const IDEAS: { re: RegExp | null; title: string; body: string }[] = [
  {
    re: /担い手|従事者|狩猟免許|捕獲者|高齢|後継|人手/,
    title: "少ない人数でも捕れる、わなの配置",
    body: "わなの位置ごとの捕獲数から、限られた人数で効率よく捕獲できる配置を検討できます。",
  },
  {
    re: /柵|防護|電気|ワイヤー|侵入防止/,
    title: "柵の効果の確認",
    body: "柵の設置場所・年度と、被害や出没の記録を重ねて、設置の前後でどう変わったかを確かめられます。",
  },
  {
    re: null,
    title: "被害が集中する区域と侵入経路",
    body: "被害の通報を地図にして、被害が集中している区域と、動物の侵入経路を示せます。",
  },
  {
    re: null,
    title: "次の計画の目標づくり",
    body: "計画の見直しの際に、実績から無理がなく検証できる目標値を一緒に設定できます。",
  },
];

export default function GovDataSection({ plan, muni }: { plan: DamagePlan; muni: string }) {
  const others = namedSpeciesTotals(plan)
    .filter((t) => !isBearSpecies(t.species))
    .slice(0, 4);
  // カードの見出し用の呼び名 (「ニホンジカ（林業）」と「ニホンジカ」を 1 つにまとめる)。
  const names = [...new Set(others.map((t) => t.species.replace(/[（(].*?[）)]/g, "").trim()))];
  const issueText = plan.issues.map((i) => i.note).join(" ");
  // 計画書の課題に関係するものを先に、残りはそのあと。
  const matched = IDEAS.filter((x) => x.re && x.re.test(issueText));
  const rest = IDEAS.filter((x) => !matched.includes(x));
  const ideas = [...matched, ...rest];

  return (
    <GovSection id="possible" title={`${muni}のデータがあれば分かること`}>
      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="m-0 font-bold text-slate-900">クマ</p>
          <p className="m-0 mt-1 text-slate-600">位置と日時が公表されている</p>
          <p className="m-0 mt-2 font-bold text-sky-800">地区・時期まで分析できる</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="m-0 font-bold text-slate-900">
            {names.length > 0 ? names.slice(0, 2).join("・") : "ほかの動物"}
            {names.length > 2 ? "など" : ""}
          </p>
          <p className="m-0 mt-1 text-slate-600">位置の記録が公開されていない</p>
          <p className="m-0 mt-2 font-bold text-slate-500">市町村全体の数字まで</p>
        </div>
      </div>

      {others.length > 0 && (
        <p className="mt-3 mb-0 text-sm leading-relaxed text-slate-700">
          計画書では、
          {others.map((t, i) => (
            <span key={t.species}>
              {i > 0 && "・"}
              {t.species}（{formatAmountK(t.amountK)}）
            </span>
          ))}
          の被害が挙げられていますが、市町村全体の数字までしか分かりません。
        </p>
      )}
      <p className="mt-2 mb-0 text-sm leading-relaxed text-slate-700">
        {muni}の手元にある被害通報・捕獲記録・柵の設置記録などをお預かりできれば、クマと同じ地図と分析をほかの動物でもお作りできます。
        {matched.length > 0 ? "計画書に書かれている課題に沿うと、" : ""}たとえば次のようなことが可能です。
      </p>
      <ol className="mt-3 space-y-2">
        {ideas.map((x, i) => (
          <li key={x.title} className="flex gap-3 rounded-lg border border-slate-200 p-3">
            <span
              aria-hidden
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-800 text-xs font-bold text-white"
            >
              {i + 1}
            </span>
            <div>
              {matched.includes(x) && (
                <p className="m-0 mb-0.5 text-[11px] font-semibold text-sky-800">計画書の課題に関連</p>
              )}
              <p className="m-0 text-sm font-bold text-slate-900">{x.title}</p>
              <p className="m-0 mt-0.5 text-[13px] leading-relaxed text-slate-600">{x.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </GovSection>
  );
}
