import type { ReactNode } from "react";
import { Check, X, ArrowDown } from "lucide-react";

/* ------------------------------------------------------------------ *
 * 記事本文で使う図表の共通部品。
 *
 * - すべてサーバーコンポーネント(JS を配らない)。外部チャートライブラリは使わない。
 * - すべて <Figure> で囲み、図のタイトル・単位・出典を必ず添える
 *   (グラフは単位/目盛り必須。出典のない数字は載せない)。
 * - モバイル最優先。横スクロールが要るのは DataTable だけにとどめる。
 * - .not-prose を付け、.article-body の段落スタイルの影響を切る。
 * ------------------------------------------------------------------ */

/** 図の枠。タイトル・補足・出典をまとめて描く。独自の SVG 図を置くときもこれで包む。 */
export function Figure({
  title,
  caption,
  source,
  children,
}: {
  /** 図のタイトル。「何の図か」が一目でわかる一文。 */
  title: ReactNode;
  /** 図の読み方や注意(任意)。 */
  caption?: ReactNode;
  /** 出典。数字を含む図では必須。 */
  source?: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
      <div className="text-[15px] font-bold leading-snug text-stone-900">
        {title}
      </div>
      <div className="mt-4">{children}</div>
      {(caption || source) && (
        <figcaption className="mt-4 space-y-1 border-t border-stone-100 pt-3 text-[13px] leading-relaxed text-stone-500">
          {caption && <p className="m-0">{caption}</p>}
          {source && <p className="m-0">出典: {source}</p>}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------------------------- 横棒グラフ ---------------------------- */

export type BarDatum = {
  label: ReactNode;
  value: number;
  /** 強調する棒(記事の主題の動物など)。 */
  highlight?: boolean;
  /** 値の横に添える補足(「全体の 4 割」など)。 */
  note?: ReactNode;
};

/**
 * 横棒グラフ。カテゴリ別の比較(動物別の被害額など)に使う。
 * 目盛り(0・中間・最大)と単位を必ず表示する。値は棒の右に数字でも書く。
 */
export function BarChart({
  title,
  unit,
  data,
  max,
  caption,
  source,
  format,
}: {
  title: ReactNode;
  /** 単位(「億円」「件」「%」)。必須。 */
  unit: string;
  data: BarDatum[];
  /** 目盛りの最大値。省略時はデータの最大値から切りのよい値を出す。 */
  max?: number;
  caption?: ReactNode;
  source?: ReactNode;
  /** 数字の書式。省略時は toLocaleString("ja-JP")。 */
  format?: (v: number) => string;
}) {
  const fmt = format ?? ((v: number) => v.toLocaleString("ja-JP"));
  const top = max ?? niceMax(Math.max(...data.map((d) => d.value), 0));
  return (
    <Figure title={title} caption={caption} source={source}>
      <div className="space-y-3">
        {data.map((d, i) => {
          const pct = top > 0 ? Math.max(0, Math.min(100, (d.value / top) * 100)) : 0;
          return (
            <div key={i}>
              <div className="flex items-baseline justify-between gap-3 text-[14px]">
                <span
                  className={
                    d.highlight ? "font-bold text-stone-900" : "text-stone-700"
                  }
                >
                  {d.label}
                </span>
                <span className="shrink-0 tabular-nums text-stone-700">
                  <span className={d.highlight ? "font-bold text-stone-900" : ""}>
                    {fmt(d.value)}
                  </span>
                  <span className="ml-0.5 text-[12px] text-stone-500">{unit}</span>
                </span>
              </div>
              <div className="mt-1 h-3.5 w-full rounded-full bg-stone-100">
                <div
                  className={`h-3.5 rounded-full ${
                    d.highlight ? "bg-amber-500" : "bg-stone-400"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              {d.note && (
                <div className="mt-1 text-[12px] text-stone-500">{d.note}</div>
              )}
            </div>
          );
        })}
      </div>
      {/* 目盛り: 0 / 中間 / 最大 + 単位 */}
      <div className="mt-2 flex justify-between text-[11px] tabular-nums text-stone-400">
        <span>0</span>
        <span>{fmt(top / 2)}</span>
        <span>
          {fmt(top)}
          {unit}
        </span>
      </div>
    </Figure>
  );
}

/** 最大値から切りのよい目盛り上限を出す(1, 2, 2.5, 5, 10 の倍数)。 */
function niceMax(v: number): number {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * exp >= v) return m * exp;
  }
  return 10 * exp;
}

/* ------------------------------ 表 ------------------------------ */

/**
 * 比較表。
 * スマホ(sm 未満)では表の列がつぶれて読めないので、行ごとのカード
 * (行見出し → 「列名: 値」の並び)に組み替える。sm 以上は通常の表。
 * 1 列目は行の見出し(動物名・方法名など)として太字にする。
 */
export function DataTable({
  title,
  head,
  rows,
  caption,
  source,
}: {
  title: ReactNode;
  head: ReactNode[];
  rows: ReactNode[][];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  return (
    <Figure title={title} caption={caption} source={source}>
      {/* スマホ: カード */}
      <ul className="m-0 list-none space-y-3 p-0 sm:hidden">
        {rows.map((r, i) => (
          <li key={i} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
            <div className="text-[15px] font-bold leading-snug text-stone-900">
              {r[0]}
            </div>
            <dl className="m-0 mt-2 space-y-2">
              {r.slice(1).map((c, j) => (
                <div key={j}>
                  <dt className="text-[12px] font-semibold text-stone-500">
                    {head[j + 1]}
                  </dt>
                  <dd className="m-0 text-[14px] leading-relaxed text-stone-800">
                    {c}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      {/* sm 以上: 表 */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-left text-[14px] leading-relaxed">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className="border-b-2 border-stone-200 bg-stone-50 px-3 py-2 font-bold text-stone-800"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="align-top">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th
                      key={j}
                      scope="row"
                      className="min-w-[6em] border-b border-stone-100 px-3 py-2.5 font-bold text-stone-900"
                    >
                      {c}
                    </th>
                  ) : (
                    <td
                      key={j}
                      className="border-b border-stone-100 px-3 py-2.5 text-stone-700"
                    >
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

/* ---------------------------- 手順 ---------------------------- */

export type Step = { title: ReactNode; body?: ReactNode };

/** 番号つきの手順(「見つけたらどうするか」など、順番に意味があるもの)。 */
export function Steps({
  title,
  steps,
  caption,
  source,
}: {
  title: ReactNode;
  steps: Step[];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  return (
    <Figure title={title} caption={caption} source={source}>
      <ol className="m-0 list-none space-y-0 p-0">
        {steps.map((s, i) => (
          <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 bg-amber-200"
                aria-hidden
              />
            )}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[15px] font-bold text-white">
              {i + 1}
            </span>
            <div className="min-w-0 pt-1">
              <div className="text-[15px] font-bold leading-snug text-stone-900">
                {s.title}
              </div>
              {s.body && (
                <div className="mt-1 text-[14px] leading-relaxed text-stone-700">
                  {s.body}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ------------------------ する / しない ------------------------ */

/** 「すること」と「してはいけないこと」を左右(スマホでは上下)に並べる。 */
export function DoDont({
  title,
  doTitle = "すること",
  dontTitle = "してはいけないこと",
  dos,
  donts,
  caption,
  source,
}: {
  title: ReactNode;
  doTitle?: ReactNode;
  dontTitle?: ReactNode;
  dos: ReactNode[];
  donts: ReactNode[];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  return (
    <Figure title={title} caption={caption} source={source}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-1.5 text-[14px] font-bold text-emerald-800">
            <Check className="h-4 w-4" aria-hidden />
            {doTitle}
          </div>
          <ul className="m-0 mt-2 list-none space-y-2 p-0 text-[14px] leading-relaxed text-stone-800">
            {dos.map((d, i) => (
              <li key={i} className="flex gap-2">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
                <span className="min-w-0">{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-1.5 text-[14px] font-bold text-red-800">
            <X className="h-4 w-4" aria-hidden />
            {dontTitle}
          </div>
          <ul className="m-0 mt-2 list-none space-y-2 p-0 text-[14px] leading-relaxed text-stone-800">
            {donts.map((d, i) => (
              <li key={i} className="flex gap-2">
                <X className="mt-1 h-3.5 w-3.5 shrink-0 text-red-600" aria-hidden />
                <span className="min-w-0">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Figure>
  );
}

/* ---------------------------- 判断の流れ ---------------------------- */

export type DecisionNode = {
  /** 問い(「羽が生えそろっている?」)。 */
  question: ReactNode;
  /** 「はい」のときの結論。 */
  yes: ReactNode;
  /** 「いいえ」のときは次の問いへ進む(最後の問いでは no に結論を書く)。 */
  no?: ReactNode;
};

/**
 * はい/いいえで進む判断の流れ。上から順に問いを読み、「はい」なら右の結論で止まる。
 * 最後の問いだけ no に結論を書く。
 */
export function DecisionFlow({
  title,
  nodes,
  caption,
  source,
}: {
  title: ReactNode;
  nodes: DecisionNode[];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  return (
    <Figure title={title} caption={caption} source={source}>
      <ol className="m-0 list-none space-y-0 p-0">
        {nodes.map((n, i) => (
          <li key={i}>
            <div className="rounded-xl border border-stone-300 bg-stone-50 p-3 text-[15px] font-bold leading-snug text-stone-900">
              Q{i + 1}. {n.question}
            </div>
            <div className="mt-2 flex gap-2 pl-3">
              <span className="mt-0.5 shrink-0 rounded-full bg-emerald-600 px-2 py-0.5 text-[12px] font-bold text-white">
                はい
              </span>
              <div className="min-w-0 text-[14px] leading-relaxed text-stone-800">
                {n.yes}
              </div>
            </div>
            {n.no && (
              <div className="mt-2 flex gap-2 pl-3">
                <span className="mt-0.5 shrink-0 rounded-full bg-stone-500 px-2 py-0.5 text-[12px] font-bold text-white">
                  いいえ
                </span>
                <div className="min-w-0 text-[14px] leading-relaxed text-stone-800">
                  {n.no}
                </div>
              </div>
            )}
            {!n.no && i < nodes.length - 1 && (
              <div className="flex items-center gap-2 py-2 pl-3 text-[13px] text-stone-500">
                <span className="rounded-full bg-stone-200 px-2 py-0.5 text-[12px] font-bold text-stone-600">
                  いいえ
                </span>
                <ArrowDown className="h-4 w-4" aria-hidden />
                次の質問へ
              </div>
            )}
            {n.no && i < nodes.length - 1 && <div className="h-4" />}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ---------------------------- 月の帯 ---------------------------- */

export type MonthRow = {
  label: ReactNode;
  /** 該当する月(1〜12)。 */
  months: number[];
  /** 帯の色。 */
  tone?: "amber" | "emerald" | "red" | "blue" | "stone";
};

const MONTH_TONE: Record<NonNullable<MonthRow["tone"]>, string> = {
  amber: "bg-amber-400",
  emerald: "bg-emerald-500",
  red: "bg-red-400",
  blue: "bg-sky-400",
  stone: "bg-stone-400",
};

/** 1〜12 月の帯で、時期(繁殖期・被害が増える時期・ヒナの季節など)を示す。 */
export function MonthCalendar({
  title,
  rows,
  caption,
  source,
}: {
  title: ReactNode;
  rows: MonthRow[];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  return (
    <Figure title={title} caption={caption} source={source}>
      <div className="space-y-3">
        <div className="grid grid-cols-12 gap-0.5 text-center text-[11px] tabular-nums text-stone-500">
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={i}>
            <div className="mb-1 text-[14px] font-semibold text-stone-800">
              {r.label}
            </div>
            <div className="grid grid-cols-12 gap-0.5">
              {months.map((m) => (
                <span
                  key={m}
                  className={`h-4 rounded-sm ${
                    r.months.includes(m)
                      ? MONTH_TONE[r.tone ?? "amber"]
                      : "bg-stone-100"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="text-right text-[11px] text-stone-400">（月）</div>
      </div>
    </Figure>
  );
}

/* ---------------------------- 柵の断面図 ---------------------------- */

/**
 * 柵を横から見た図。電気柵の段の高さや、柵の高さ・地際のすき間を cm で示す。
 * 動物の目安の高さ(鼻先・肩など)も書き込める。寸法は記事の出典どおりの数字だけを使う。
 */
export function FenceDiagram({
  title,
  height,
  wires = [],
  mesh = false,
  overhang,
  gap,
  marks = [],
  caption,
  source,
}: {
  title: ReactNode;
  /** 柵(支柱)の高さ cm。 */
  height: number;
  /** 電気柵の電線の高さ cm(地面から)。 */
  wires?: number[];
  /** 金網・ワイヤーメッシュを描く。 */
  mesh?: boolean;
  /** 上部の外側への折り返しの長さ cm(任意)。 */
  overhang?: number;
  /** 地面とのすき間 cm(注意として赤で示す。任意)。 */
  gap?: number;
  /** 右側に書く目安の高さ(「シカの肩の高さ」など)。 */
  marks?: { at: number; label: string }[];
  caption?: ReactNode;
  source?: ReactNode;
}) {
  // 縦は最大値 + 余白で正規化。描画領域 300×220。
  const top = Math.max(height + (overhang ?? 0), ...wires, ...marks.map((m) => m.at)) * 1.12;
  const H = 220;
  const groundY = H - 20;
  const y = (cm: number) => groundY - (cm / top) * (groundY - 12);
  const postX = 120;
  const fenceRight = 230;
  return (
    <Figure title={title} caption={caption} source={source}>
      <svg
        viewBox={`0 0 320 ${H}`}
        className="h-auto w-full max-w-md"
        role="img"
        aria-label="柵を横から見た図"
      >
        {/* 地面 */}
        <line x1="10" x2="310" y1={groundY} y2={groundY} stroke="#78716c" strokeWidth="2" />
        <text x="308" y={groundY + 15} fontSize="11" fill="#78716c" textAnchor="end">
          地面
        </text>
        {/* 目盛り(左) */}
        {[0, height / 2, height].map((cm, i) => (
          <g key={i}>
            <line x1="56" x2="64" y1={y(cm)} y2={y(cm)} stroke="#a8a29e" />
            <text x="52" y={y(cm) + 4} fontSize="11" fill="#57534e" textAnchor="end">
              {Math.round(cm)}cm
            </text>
          </g>
        ))}
        <line x1="60" x2="60" y1={y(0)} y2={y(height)} stroke="#a8a29e" />
        {/* 金網 */}
        {mesh && (
          <g>
            <rect
              x={postX}
              y={y(height)}
              width={fenceRight - postX}
              height={y(gap ?? 0) - y(height)}
              fill="url(#mesh)"
              stroke="#57534e"
            />
            <defs>
              <pattern id="mesh" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M0 0H10M0 0V10" stroke="#a8a29e" strokeWidth="1" />
              </pattern>
            </defs>
          </g>
        )}
        {/* 支柱 */}
        {[postX, fenceRight].map((x) => (
          <rect key={x} x={x - 3} y={y(height)} width="6" height={groundY - y(height)} fill="#57534e" />
        ))}
        {/* 折り返し */}
        {overhang ? (
          <line
            x1={postX}
            x2={postX - 24}
            y1={y(height)}
            y2={y(height + overhang)}
            stroke="#57534e"
            strokeWidth="3"
          />
        ) : null}
        {/* 電線 */}
        {wires.map((w, i) => (
          <g key={i}>
            <line x1={postX} x2={fenceRight} y1={y(w)} y2={y(w)} stroke="#d97706" strokeWidth="2.5" />
            <text x={fenceRight + 6} y={y(w) + 4} fontSize="11" fill="#b45309">
              {w}cm
            </text>
          </g>
        ))}
        {/* すき間 */}
        {gap ? (
          <g>
            <rect
              x={postX}
              y={y(gap)}
              width={fenceRight - postX}
              height={groundY - y(gap)}
              fill="#fee2e2"
              stroke="#ef4444"
              strokeDasharray="4 3"
            />
            <text
              x={(postX + fenceRight) / 2}
              y={(y(gap) + groundY) / 2 + 4}
              fontSize="11"
              fill="#b91c1c"
              textAnchor="middle"
            >
              すき間 {gap}cm
            </text>
          </g>
        ) : null}
        {/* 目安の高さ */}
        {marks.map((m, i) => (
          <g key={i}>
            <line
              x1={postX - 40}
              x2={300}
              y1={y(m.at)}
              y2={y(m.at)}
              stroke="#0284c7"
              strokeDasharray="3 3"
            />
            <text x="300" y={y(m.at) - 4} fontSize="11" fill="#0369a1" textAnchor="end">
              {m.label}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}
