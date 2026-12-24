"use client";

import { Printer } from "lucide-react";

/** ブラウザの印刷（「PDFに保存」を含む）を開くボタン。印刷物には出さない。 */
export default function PrintButton({ label = "印刷・PDFで保存" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-[13px] font-semibold text-slate-700 hover:border-sky-700 hover:text-sky-800 print:hidden"
    >
      <Printer size={15} aria-hidden />
      {label}
    </button>
  );
}
