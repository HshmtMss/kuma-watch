"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* ------------------------------------------------------------------ *
 * 記事の共有と、画面の端に固定するボタン。
 *
 * 以前は右下に 5 つの丸ボタン(戻る/X/LINE/コピー/先頭へ)を縦に積んでいて、
 * スマホでは本文の右端に常にかぶっていた。共有は読み終えたときに使うものなので
 * 本文末尾の 1 行(ArticleShareRow)へ移し、固定ボタンは迷子防止の
 * 「記事一覧へ戻る」「先頭へ」の 2 つ(ArticleFab)だけにする。
 * ------------------------------------------------------------------ */

const btn =
  "flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm hover:border-amber-400 hover:bg-amber-50";

/** 本文末尾の共有ボタン(X / LINE / URL コピー)。 */
export function ArticleShareRow({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const shareText = `${title} | くまウォッチ`;
  const xUrl = `https://twitter.com/intent/tweet?text=${enc(shareText)}&url=${enc(url)}`;
  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${enc(url)}&text=${enc(shareText)}`;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API が使えない環境では何もしない (古いモバイル等)
    }
  };

  return (
    <div className="not-prose my-8 flex flex-wrap items-center gap-3">
      <span className="text-[14px] font-semibold text-stone-700">
        この記事を共有する
      </span>
      <div className="flex gap-2">
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LINE で共有"
          className={`${btn} text-[#06C755]`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
          </svg>
        </a>
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X で共有"
          className={btn}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25h6.83l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
          </svg>
        </a>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "URL をコピーしました" : "URL をコピー"}
          className={btn}
        >
          {copied ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.102m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          )}
        </button>
      </div>
      {copied && <span className="text-[13px] text-emerald-700">コピーしました</span>}
    </div>
  );
}

/** 画面右下に固定する「記事一覧へ戻る」「先頭へ」。先頭へは 400px 以上スクロールしたら出す。 */
export function ArticleFab({ backHref = "/articles" }: { backHref?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      <Link
        href={backHref}
        title="記事一覧へ戻る"
        aria-label="記事一覧へ戻る"
        className={`${btn} shadow-md`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </Link>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="先頭へ戻る"
        aria-label="先頭へ戻る"
        aria-hidden={!scrolled}
        tabIndex={scrolled ? undefined : -1}
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 text-white shadow-md transition-opacity duration-200 hover:bg-amber-600 ${
          scrolled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
