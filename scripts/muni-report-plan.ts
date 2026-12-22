/**
 * 市町村別レポート (build-muni-report.ts) に足す「鳥獣被害防止計画」まわりの章。
 *
 * 問い合わせを受けた自治体に渡す無料レポートの見本で使う。構成:
 *   第1部 計画の要点        … その自治体の計画書を原本の数字のまま 1 枚に整理
 *   (第2部 クマ出没の分析  … 既存の 01〜12 章)
 *   第3部 計画書とデータ    … 計画書の記述を出没データで確かめる/近隣の計画/
 *                              生息域の広がり/御市のデータで分かること
 *
 * 不変条件 (src/lib/damage-plans.ts と同じ):
 *   - 計画書の数字は原本どおり。合算して新しい数字を作るときは「合算」と明記する。
 *   - 目標は並べるだけで、達成・未達の評価はしない。
 *   - 近隣比較は順位を付けない (距離順に並べる)。
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  allDamagePlans,
  formatAmountK,
  formatAreaA,
  type DamagePlan,
} from "../src/lib/damage-plans";
import { JAPAN_MUNICIPALITIES } from "../src/data/japan-municipalities";
import type { AnalyticsRecord } from "../src/lib/sighting-analytics";

type Esc = (s: string) => string;
type Num = (n: number) => string;
type BarChart = (
  data: { label: string; value: number; alt?: number }[],
  opts: { unit: string; altLabel?: string; height?: number },
) => string;

export type PlanContext = {
  plan: DamagePlan;
  pref: string;
  muni: string;
  esc: Esc;
  num: Num;
  barChart: BarChart;
};

/** 市町村マスターから cityCode を引く (表示名は郡名つき/なしの両方を試す)。 */
export function findCityCode(pref: string, muni: string): string | undefined {
  const hit =
    JAPAN_MUNICIPALITIES.find((m) => m.prefName === pref && m.cityName === muni) ??
    JAPAN_MUNICIPALITIES.find(
      (m) => m.prefName === pref && m.cityName.replace(/^.+?郡/, "") === muni,
    );
  return hit?.cityCode;
}

function speciesTotals(plan: DamagePlan): { species: string; amountK: number }[] {
  const m = new Map<string, number>();
  for (const r of plan.damage?.rows ?? []) {
    if (r.amountK == null || r.amountK <= 0) continue;
    m.set(r.species, (m.get(r.species) ?? 0) + r.amountK);
  }
  return [...m.entries()]
    .map(([species, amountK]) => ({ species, amountK }))
    .sort((a, b) => b.amountK - a.amountK);
}

// 「ツキノワグマ」は濁音、「アナグマ」はクマではないので両方に注意する。
const isBear = (s: string) => /クマ|グマ|熊/.test(s) && !/アナグマ/.test(s);

// ─── 第1部 計画の要点 ───
export function planSummaryHtml(c: PlanContext): string {
  const { plan, muni, esc, num, barChart } = c;
  const d = plan.damage;
  const totals = speciesTotals(plan);
  const max = Math.max(1, ...totals.map((t) => t.amountK));
  const noAmount = (d?.rows ?? [])
    .filter((r) => r.amountK == null || r.amountK === 0)
    .map((r) => r.species);

  const trend =
    plan.trend.find((t) => t.species === "全体") ??
    plan.trend.find((t) => t.species === totals[0]?.species);
  const trendPts = (trend?.points ?? []).filter((p) => p.amountK != null);

  const AGG = /全体|合計|獣類|鳥類/;
  const targets = plan.targets.some((t) => AGG.test(t.scope))
    ? plan.targets.filter((t) => AGG.test(t.scope))
    : plan.targets;
  const fmtT = (v: number | null, unit: string) =>
    v == null ? "—" : unit === "千円" ? formatAmountK(v) : unit === "a" ? formatAreaA(v) : `${num(v)}${unit}`;

  return `
<h2><span class="n">第1部</span>${esc(muni)}の鳥獣被害防止計画の要点</h2>
<p class="lead">${esc(muni)}が公表している「${esc(plan.planTitle ?? "鳥獣被害防止計画")}」（${esc(plan.createdFY ?? "")}作成、計画期間 ${esc(plan.period ?? "")}）を、原本の数字のまま整理しました。${plan.status === "joint" && plan.jointWith?.length ? `この計画は${esc(plan.jointWith.join("・"))}との共同計画です。` : ""}</p>

<div class="kpis">
  ${d?.totalAmountK != null ? `<div class="kpi"><b>${esc(formatAmountK(d.totalAmountK))}</b><span>${esc(d.year ?? "")}の農作物被害（合計）</span></div>` : ""}
  ${d?.totalAreaA != null ? `<div class="kpi"><b>${esc(formatAreaA(d.totalAreaA))}</b><span>被害面積</span></div>` : ""}
  <div class="kpi"><b>${num(plan.targetSpecies.length)} 種</b><span>計画の対象鳥獣</span></div>
</div>

${
  totals.length
    ? `<h3>動物ごとの被害額（${esc(d?.year ?? "")}）</h3>
<table class="rank"><tbody>${totals
        .map(
          (t) => `<tr><th scope="row">${esc(t.species)}</th><td class="bar"><span style="width:${(t.amountK / max) * 100}%"></span></td><td class="n">${esc(formatAmountK(t.amountK))}</td><td class="x">${d?.totalAmountK ? `${((t.amountK / d.totalAmountK) * 100).toFixed(1)}%` : ""}</td></tr>`,
        )
        .join("")}</tbody></table>
${noAmount.length ? `<p class="note">被害額の記載がない・0 円の動物：${esc(noAmount.join("、"))}。計画書では「定量的に把握できていない」とされている場合があり、被害が無いという意味ではありません。</p>` : ""}`
    : ""
}

${
  trendPts.length >= 2
    ? `<h3>被害額の推移（${esc(trend!.species)}）</h3>
<figure>${barChart(
        trendPts.map((p) => ({ label: p.year, value: Math.round((p.amountK ?? 0) / 10) })),
        { unit: "万円", height: 170 },
      )}</figure>`
    : ""
}

${
  targets.length
    ? `<h3>計画で掲げている目標</h3>
<table class="rank"><thead><tr><th>対象・指標</th><td class="n">現状</td><td class="n">目標</td><td></td></tr></thead><tbody>${targets
        .map(
          (t) => `<tr><th scope="row">${esc(t.scope)}・${esc(t.indicator)}</th><td class="n">${esc(fmtT(t.current, t.unit))}<small>（${esc(t.currentYear ?? "")}）</small></td><td class="n">${esc(fmtT(t.target, t.unit))}<small>（${esc(t.targetYear ?? "")}）</small></td><td></td></tr>`,
        )
        .join("")}</tbody></table>`
    : ""
}

${
  plan.issues.length
    ? `<h3>計画書に書かれている課題</h3>
<ul>${plan.issues.map((i) => `<li>${esc(i.note)}${i.page ? `<small>（p.${i.page}）</small>` : ""}</li>`).join("")}</ul>`
    : ""
}
<p class="note">出典：<a href="${esc(plan.sourceUrl ?? "")}">${esc(plan.planTitle ?? "")}</a>。金額は原本の千円単位を万円に換算しています。${plan.hasDiscrepancy ? "計画書の中で表によって数値が異なる箇所は、それぞれの表の値をそのまま載せています。" : ""}</p>`;
}

// ─── 第3部-1 計画書の記述を出没データで確かめる ───
const FRUITS: { key: string; re: RegExp }[] = [
  { key: "柿", re: /柿|カキ(?!ノキ)/ },
  { key: "梨", re: /梨|ナシ/ },
  { key: "栗", re: /栗|クリ(?!ーム)/ },
  { key: "りんご", re: /りんご|リンゴ|林檎/ },
];

export function planVsDataHtml(
  c: PlanContext,
  muniRecords: AnalyticsRecord[],
): string {
  const { plan, esc, num, barChart } = c;
  const bearNotes = plan.trendNotes.filter((n) => isBear(n.species));
  const bearRow = speciesTotals(plan).find((t) => isBear(t.species));

  // 果樹に触れた出没記録 (コメントの語句判定)
  const withComment = muniRecords.filter((r) => (r.comment ?? "").trim());
  const fruitRecs = withComment.filter((r) => FRUITS.some((f) => f.re.test(r.comment ?? "")));
  const byFruit = FRUITS.map((f) => ({
    name: f.key,
    count: withComment.filter((r) => f.re.test(r.comment ?? "")).length,
  })).filter((x) => x.count > 0);
  const monthly = new Array(12).fill(0) as number[];
  for (const r of fruitRecs) {
    const m = Number((r.date ?? "").slice(5, 7));
    if (m >= 1 && m <= 12) monthly[m - 1] += 1;
  }
  const bySection = new Map<string, number>();
  for (const r of fruitRecs) {
    const s = (r.sectionName ?? "").trim();
    if (s) bySection.set(s, (bySection.get(s) ?? 0) + 1);
  }
  const topSections = [...bySection.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  if (!bearNotes.length && !bearRow && fruitRecs.length === 0) return "";

  return `
<h2><span class="n">第3部-1</span>計画書の記述を、出没データで確かめる</h2>
<p class="lead">計画書に書かれているクマの状況と、くまウォッチが集めた出没記録を並べます。</p>
${
  bearNotes.length || bearRow
    ? `<div class="note"><b>計画書の記述</b>：${bearNotes.map((n) => esc(n.note)).join(" ")}${bearRow ? `（クマによる農作物被害は ${esc(plan.damage?.year ?? "")} ${esc(formatAmountK(bearRow.amountK))}）` : ""}</div>`
    : ""
}
<p>出没記録 ${num(muniRecords.length)} 件のうち、内容のメモがある ${num(withComment.length)} 件を見ると、<b>果樹（柿・梨・栗・りんご）に触れた記録が ${num(fruitRecs.length)} 件</b>（${withComment.length ? ((fruitRecs.length / withComment.length) * 100).toFixed(1) : 0}%）ありました。</p>
${byFruit.length ? `<table class="rank"><tbody>${byFruit.map((b) => `<tr><th scope="row">${esc(b.name)}</th><td class="bar"><span style="width:${(b.count / Math.max(...byFruit.map((x) => x.count))) * 100}%"></span></td><td class="n">${num(b.count)} 件</td><td class="x"></td></tr>`).join("")}</tbody></table>` : ""}
${
  fruitRecs.length >= 5
    ? `<h3>果樹に触れた記録の月別件数</h3>
<figure>${barChart(
        monthly.map((v, i) => ({ label: `${i + 1}月`, value: v })),
        { unit: "件", height: 150 },
      )}</figure>`
    : ""
}
${
  topSections.length
    ? `<h3>果樹に触れた記録が多い地区</h3>
<table class="rank"><tbody>${topSections
        .map(
          ([s, n]) => `<tr><th scope="row">${esc(s)}</th><td class="bar"><span style="width:${(n / topSections[0][1]) * 100}%"></span></td><td class="n">${num(n)} 件</td><td class="x"></td></tr>`,
        )
        .join("")}</tbody></table>
<p>これらの地区は、<b>放任果樹の伐採・収穫の呼びかけを優先する候補</b>です。どの木が誰の管理か（所有者・空き家か）は、地区の聞き取りと組み合わせることで特定できます。</p>`
    : ""
}
<p class="note">果樹の判定は記録本文の語句によるため、「柿の木の近くで目撃」のような記録も含みます。食害そのものの件数ではありません。メモのない記録は数えていません。</p>`;
}

// ─── 第3部-2 近隣の計画 ───
export function neighborPlansHtml(c: PlanContext, maxKm = 35): string {
  const { plan, pref, esc } = c;
  const self = JAPAN_MUNICIPALITIES.find((m) => m.cityCode === plan.cityCode);
  if (!self) return "";
  const dist = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLon = ((b.lon - a.lon) * Math.PI) / 180;
    const x =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  const rows = allDamagePlans()
    .filter((p) => p.verified && p.cityCode !== plan.cityCode && p.status !== "not_found")
    .map((p) => {
      const m = JAPAN_MUNICIPALITIES.find((x) => x.cityCode === p.cityCode);
      return m && m.prefName === pref ? { p, km: dist(self, m) } : null;
    })
    .filter((x): x is { p: DamagePlan; km: number } => !!x && x.km <= maxKm)
    .sort((a, b) => a.km - b.km);
  if (!rows.length) return "";

  return `
<h2><span class="n">第3部-2</span>近隣の市町村の計画</h2>
<p class="lead">中心から約 ${maxKm}km 以内の市町村が公表している計画を、近い順に並べました（被害の多い少ないの順位ではありません）。同じ動物が周辺でどう扱われているかを見ると、広域で連携できる対策が見えてきます。</p>
<table class="rank"><thead><tr><th>市町村</th><td>計画期間</td><td>被害額の多い動物（基準年度）</td><td></td></tr></thead><tbody>${rows
    .map(({ p }) => {
      const top = speciesTotals(p).slice(0, 3);
      return `<tr><th scope="row">${esc(p.muni)}</th><td class="x">${esc(p.period ?? "")}</td><td>${top.length ? top.map((t) => `${esc(t.species)} ${esc(formatAmountK(t.amountK))}`).join("、") : "記載なし"}<small>（${esc(p.damage?.year ?? "")}）</small></td><td></td></tr>`;
    })
    .join("")}</tbody></table>
<p class="note">各市町村の計画書の被害の現状表から、動物ごとに合算して多い順に最大 3 種を示しています。基準年度が市町村によって異なります。</p>`;
}

// ─── 第3部-3 生息域の広がり (環境省 自然環境保全基礎調査) ───
// 調査回ごとにメッシュの大きさ・調べ方が違うので、比べるのは約 5km メッシュ同士だけ。
// クマの第4・5回 (専門家アンケート) と、1978 年の値に疑義があるサルは使わない。
type DistPoint = { year: string; presentCells5km?: number; presentCells10km?: number };
type DistData = {
  source: { title: string; url: string; surveyYear: string; meshUnit: string }[];
  muni: { cityCode: string; totalCells5km: number; bySpecies: Record<string, DistPoint[]> };
};
const DIST_SPECIES: { key: string; map?: string; note?: string }[] = [
  { key: "ニホンジカ", map: "map-deer.png", note: "2003 年より後の区画データは公開されていません（環境省の公表は図のみ）。" },
  { key: "イノシシ", note: "1978 年は約 10km 区画の調査しかないため、比較していません。" },
  { key: "ツキノワグマ", map: "map-bear.png", note: "2018 年は 2010〜2017 年度の情報を積み上げた値で、単年の調査より広めに出ます。" },
];

export function distributionHtml(c: PlanContext, distPath: string | undefined): string {
  const { muni, esc, num } = c;
  if (!distPath || !existsSync(distPath)) return "";
  const dist = JSON.parse(readFileSync(distPath, "utf8")) as DistData;
  if (dist.muni.cityCode !== c.plan.cityCode) return "";
  const total = dist.muni.totalCells5km;
  const dir = dirname(distPath);
  const rows = DIST_SPECIES.map((sp) => {
    const pts = (dist.muni.bySpecies[sp.key] ?? []).filter(
      (p): p is DistPoint & { presentCells5km: number } => p.presentCells5km != null,
    );
    return { ...sp, pts };
  }).filter((r) => r.pts.length > 0);
  if (!rows.length) return "";
  const maps = rows
    .filter((r) => r.map && existsSync(join(dir, r.map)))
    .map(
      (r) =>
        `<figure><img alt="${esc(r.key)}の生息確認区画（最も古い調査と最新の調査）" style="width:100%;height:auto" src="data:image/png;base64,${readFileSync(join(dir, r.map!)).toString("base64")}"></figure>`,
    )
    .join("");
  return `
<h2><span class="n">第3部-3</span>生息域の広がり</h2>
<p class="lead">環境省の自然環境保全基礎調査をもとに、${esc(muni)}にかかる約 5km 四方の区画（${num(total)} 区画）のうち、生息が確認された区画の数を調査年ごとに数えました。</p>
<table class="rank"><thead><tr><th>動物</th><td>生息が確認された区画（全 ${num(total)} 区画中）</td><td></td><td></td></tr></thead><tbody>${rows
    .map(
      (r) =>
        `<tr><th scope="row">${esc(r.key)}</th><td>${r.pts.map((p) => `${esc(p.year)}年 <b>${num(p.presentCells5km)}</b>`).join(" → ")}${r.note ? `<br><small>${esc(r.note)}</small>` : ""}</td><td></td><td></td></tr>`,
    )
    .join("")}</tbody></table>
${maps}
${rows.map((r) => { const a = r.pts[0], b = r.pts.at(-1)!; return r.pts.length >= 2 ? `<p><b>${esc(r.key)}</b>：${esc(a.year)}年の ${num(a.presentCells5km)} 区画から、${esc(b.year)}年には ${num(b.presentCells5km)} 区画（市内の ${Math.round((b.presentCells5km / total) * 100)}%）になりました。</p>` : `<p><b>${esc(r.key)}</b>：${esc(b.year)}年の時点で ${num(b.presentCells5km)} 区画（市内の ${Math.round((b.presentCells5km / total) * 100)}%）で生息が確認されています。</p>`; }).join("")}
<p class="note">区画の数は分布の広がりの目安で、個体数や密度ではありません。「情報がない」区画は「いない」という意味ではありません。調査回によって調べ方が異なり、元の区画番号を現在の区画に当てはめているため、市境付近では 1 区画程度ずれることがあります。<br>出典：${[...new Map(dist.source.map((s) => [s.url, s])).values()].map((s) => `<a href="${esc(s.url)}">${esc(s.title)}</a>`).join("、")}</p>`;
}

// ─── 第3部-4 御市のデータで分かること (有料分析の案内) ───
const ISSUE_TO_ANALYSIS: { re: RegExp; text: string }[] = [
  { re: /担い手|高齢|従事者|狩猟者|捕獲者/, text: "わなの位置ごとの捕獲数から、少ない人数でも捕れる配置を検討できます。" },
  { re: /柵|防護|侵入防止/, text: "柵の設置場所・年度と被害・出没の記録を重ねて、設置前後の変化（効果）を確かめられます。" },
  { re: /放任果樹|果樹|柿|誘引/, text: "果樹の位置と出没地点を重ねて、伐採・収穫を優先する木を絞り込めます。" },
  { re: /地区|集落|区域|重点/, text: "被害通報を地図にして、被害が集中している区域と侵入経路を示せます。" },
  { re: /把握|定量|実態/, text: "被害の聞き取り・通報の記録様式をそろえ、次の計画で数字を出せる仕組みを作れます。" },
];

export function nextStepHtml(c: PlanContext): string {
  const { plan, muni, esc } = c;
  const nonBear = speciesTotals(plan).filter((t) => !isBear(t.species)).slice(0, 4);
  const offers = new Set<string>();
  for (const i of plan.issues) {
    for (const m of ISSUE_TO_ANALYSIS) if (m.re.test(i.note)) offers.add(m.text);
  }
  offers.add("次の計画（3 年ごとの見直し）で、実績から無理がなく検証できる目標値を一緒に設定できます。");
  return `
<h2><span class="n">第3部-4</span>${esc(muni)}のデータがあれば分かること</h2>
<p>このレポートは公開されている情報だけで作成しました。クマは出没の位置と日時が公表されているため地区・時期まで分析できますが、${nonBear.length ? `<b>${nonBear.map((t) => `${esc(t.species)}（${esc(formatAmountK(t.amountK))}）`).join("・")}</b>` : "クマ以外の動物"}は位置の記録が公開されておらず、市全体の数字までしか分かりません。</p>
<p>${esc(muni)}の手元にある被害通報・捕獲記録・柵の設置記録をお預かりできれば、クマと同じ地図と分析を他の動物でも作成できます。計画書に挙げられている課題に沿うと、たとえば次のことが可能です。</p>
<div class="actions"><ol>${[...offers].map((o) => `<li>${esc(o)}</li>`).join("")}</ol></div>`;
}
