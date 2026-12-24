"use client";

import { useEffect, useRef, useState } from "react";
import { X, Maximize } from "lucide-react";
import type { Map as LeafletMap } from "leaflet";

export type MiniSighting = {
  lat: number;
  lon: number;
  date: string;
  sectionName?: string;
  comment?: string;
  /** 出没ID。通知(?s=<id>)で着地したとき、この記録を強調表示するために使う。 */
  id?: string;
};

type Props = {
  centerLat: number;
  centerLon: number;
  records: MiniSighting[];
  zoom?: number;
  height?: string;
  recencyHighlightDays?: number;
  /** 中央の黄色マーク（代表地点）を表示するか。デフォルト false（市町村ページでは
   *  「代表地点」が利用者の関心と無関係なので非表示にする）。 */
  showCenterMarker?: boolean;
  /** 中心からの半径(km)。指定すると円を描く。観光地ページで「通知/表示はこの範囲」
   *  を視覚化するのに使う（観光地は半径10km基準）。 */
  radiusKm?: number;
  /** 行政界 GeoJSON のURL (都道府県別ファイル /data/boundaries/{prefCode}.json)。
   *  boundaryCode と併せて指定すると、その市町村のポリゴンだけを強調表示する。 */
  boundaryUrl?: string;
  /** 強調する市町村の 5 桁コード (japan-municipalities の cityCode = N03_007)。 */
  boundaryCode?: string;
  /** 英語ページ (/en 配下) から使う場合に true。地図の操作 UI と吹き出しの
   *  定型文を英語にする。出没データ本体(地名・本文)は日本語のまま。 */
  en?: boolean;
};

const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

/**
 * 英語ページ用のタイル。標準 OSM は現地語ラベル＝日本国内は漢字なので、訪日の
 * 読み手には地名が読めない。ラテン文字併記のタイルを配信する提供元 (Stadia 等)
 * の URL を env で差し替える。未設定なら標準 OSM のまま (フェイルセーフ)。
 *
 *   NEXT_PUBLIC_EN_TILE_URL    例: https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png
 *   NEXT_PUBLIC_EN_TILE_ATTRIB 提供元が求める帰属表示 (未設定なら OSM のもの)
 *
 * 提供元を固定しないのは、契約先が変わってもコード変更なしで切り替えるため。
 */
const EN_TILE_URL = process.env.NEXT_PUBLIC_EN_TILE_URL;
const EN_TILE_ATTRIB = process.env.NEXT_PUBLIC_EN_TILE_ATTRIB;
const TILE_ATTRIB =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export default function MiniSightingsMap({
  centerLat,
  centerLon,
  records,
  zoom = 11,
  height = "360px",
  recencyHighlightDays = 90,
  showCenterMarker = false,
  radiusKm,
  boundaryUrl,
  boundaryCode,
  en = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      if (!ref.current) return;
      const L = (await import("leaflet")).default;
      if (disposed || !ref.current) return;

      const map = L.map(ref.current, {
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
      }).setView([centerLat, centerLon], zoom);
      mapRef.current = map;

      const useEnTiles = en && Boolean(EN_TILE_URL);
      L.tileLayer(useEnTiles ? EN_TILE_URL! : TILE_URL, {
        attribution: useEnTiles ? (EN_TILE_ATTRIB ?? TILE_ATTRIB) : TILE_ATTRIB,
        maxZoom: 18,
        // detectRetina は付けない。Leaflet の detectRetina は tileSize を半分に
        // して zoomOffset を +1 するため、取得タイル数が 4 倍になる (無料枠を
        // 一気に食う)。URL の {r} は Browser.retina だけで @2x に置換されるので、
        // 高解像度版はリクエスト数を増やさずに得られる。
      }).addTo(map);

      // 行政界の強調（市町村ページ）。県別 GeoJSON を取得し、該当コードの
      // ポリゴンだけを描いて範囲にフィットさせる。失敗しても地図表示は継続。
      if (boundaryUrl && boundaryCode) {
        try {
          const res = await fetch(boundaryUrl);
          if (!disposed && res.ok) {
            const gj = (await res.json()) as {
              features?: { properties?: { code?: string } }[];
            };
            const feats = (gj.features ?? []).filter(
              (f) => f.properties?.code === boundaryCode,
            );
            if (!disposed && feats.length > 0) {
              const layer = L.geoJSON(
                { type: "FeatureCollection", features: feats } as never,
                {
                  style: {
                    color: "#2563eb",
                    weight: 2.5,
                    fillColor: "#3b82f6",
                    fillOpacity: 0.06,
                  },
                  interactive: false,
                },
              ).addTo(map);
              map.fitBounds(layer.getBounds(), {
                padding: [16, 16],
                maxZoom: 13,
              });
            }
          }
        } catch {
          /* 境界が引けなくても地図はそのまま表示する */
        }
      }

      // 半径円（観光地の 10km 圏など）。マーカーより先に敷いて下に置く。
      if (typeof radiusKm === "number" && radiusKm > 0) {
        L.circle([centerLat, centerLon], {
          radius: radiusKm * 1000,
          color: "#0d9488",
          weight: 1.5,
          fillColor: "#14b8a6",
          fillOpacity: 0.06,
          interactive: false,
        }).addTo(map);
      }

      if (showCenterMarker) {
        L.circleMarker([centerLat, centerLon], {
          radius: 11,
          color: "#92400e",
          weight: 2,
          fillColor: "#fde68a",
          fillOpacity: 0.7,
        }).addTo(map);
      }

      const now = Date.now();
      const recentMs = recencyHighlightDays * 86_400_000;
      // 通知(?s=<出没ID>)で着地したとき、その出没ピンを強調＆自動で開く。
      // 「さっきの通知はどれ？」を無くすため。URL は client でしか読めないので
      // ここ(useEffect 内)で読む＝ページは静的のままにできる。
      const highlightId =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("s")
          : null;
      let hlMarker: ReturnType<typeof L.circleMarker> | null = null;
      let hlLatLon: [number, number] | null = null;
      // タッチデバイスで押しやすい大きさ。circleMarker の HitBox は radius と一致するため、
      // 小さすぎると指でタップしてポップアップが開かない。10〜12px なら親指でも届く。
      for (const r of records) {
        const t = Date.parse(r.date);
        const isRecent = Number.isFinite(t) && now - t <= recentMs;
        const isHighlight = Boolean(highlightId && r.id && r.id === highlightId);
        const marker = L.circleMarker([r.lat, r.lon], {
          radius: isHighlight ? 13 : isRecent ? 10 : 8,
          color: isHighlight ? "#b45309" : isRecent ? "#7f1d1d" : "#6b7280",
          weight: isHighlight ? 4 : isRecent ? 2 : 1.5,
          fillColor: isHighlight ? "#f59e0b" : isRecent ? "#dc2626" : "#9ca3af",
          fillOpacity: isHighlight ? 1 : isRecent ? 0.9 : 0.7,
        });
        if (isHighlight) {
          hlMarker = marker;
          hlLatLon = [r.lat, r.lon];
        }
        const date = r.date || (en ? "(date unknown)" : "(日付不明)");
        const where = r.sectionName ? `<div>${escapeHtml(r.sectionName)}</div>` : "";
        // comment が出典 URL そのものの場合 (例: 報道記事 URL) は、生 URL を
        // 出さず「報道記事を見る ↗」リンクに置き換える。ユーザーには URL 文字列が
        // 意味不明なため。テキスト + URL 混在は従来どおりテキスト表示。
        const rawComment = (r.comment || "").trim();
        const isUrlComment = /^https?:\/\/\S+$/i.test(rawComment);
        const note = rawComment
          ? isUrlComment
            ? `<div style="margin-top:2px"><a href="${escapeHtml(rawComment)}" target="_blank" rel="noopener noreferrer" style="color:#b45309;text-decoration:underline">${en ? "Read the news report ↗" : "報道記事を見る ↗"}</a></div>`
            : `<div style="margin-top:2px;color:#374151">${escapeHtml(rawComment).slice(0, 120)}</div>`
          : "";
        marker.bindPopup(
          `<div style="font-size:12px;line-height:1.4">
             <div style="font-weight:700">${escapeHtml(date)}</div>
             ${where}
             ${note}
           </div>`,
        );
        marker.addTo(map);
      }

      // 通知で指定された出没ピンがあれば、そこへ寄せて吹き出しを自動で開く。
      if (hlMarker && hlLatLon) {
        map.setView(hlLatLon, Math.max(zoom, 13));
        hlMarker.openPopup();
      }

      cleanup = () => {
        map.remove();
        mapRef.current = null;
      };
    })();

    return () => {
      disposed = true;
      if (cleanup) cleanup();
    };
  }, [centerLat, centerLon, zoom, records, recencyHighlightDays, showCenterMarker, radiusKm, boundaryUrl, boundaryCode, en]);

  // 全画面切替時: コンテナのサイズが変わるので Leaflet に再計測させる。
  // 全画面中はホイールズームを有効化（じっくり見たいケースなので操作性を上げる）。
  useEffect(() => {
    const m = mapRef.current;
    if (!m) return;
    const id = window.setTimeout(() => {
      m.invalidateSize();
      if (isFull) m.scrollWheelZoom.enable();
      else m.scrollWheelZoom.disable();
    }, 60);
    return () => window.clearTimeout(id);
  }, [isFull]);

  // 全画面中は Esc で閉じる + 背面スクロールをロック。
  useEffect(() => {
    if (!isFull) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFull(false);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isFull]);

  // この埋め込み地図が画面に入っている間は、ページ下部の固定 CTA (「地図を開く」)
  // が地図に被って半円状のボタンが食い込んで見えるため、body に data-map-onscreen を
  // 立てて CTA を隠す (実際の非表示は globals.css 側の CSS で行う)。
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          document.body.setAttribute("data-map-onscreen", "1");
        } else {
          document.body.removeAttribute("data-map-onscreen");
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.removeAttribute("data-map-onscreen");
    };
  }, []);

  return (
    <div className={isFull ? "fixed inset-0 z-[2000] bg-white" : "relative"}>
      <div
        ref={ref}
        style={{
          height: isFull ? "100%" : height,
          width: "100%",
          borderRadius: isFull ? 0 : "12px",
          overflow: "hidden",
        }}
        className="border border-stone-200 bg-stone-100"
        aria-label={en ? "Map of nearby bear sightings" : "周辺のクマ目撃マップ"}
      />
      <button
        type="button"
        onClick={() => setIsFull((v) => !v)}
        className="absolute right-2 top-2 z-[1000] flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-700 shadow ring-1 ring-stone-200 backdrop-blur hover:bg-white print:hidden"
        aria-label={
          isFull
            ? en
              ? "Exit full screen"
              : "全画面を閉じる"
            : en
              ? "View map full screen"
              : "地図を全画面で表示"
        }
      >
        {isFull ? (
          <>
            <X size={14} aria-hidden /> {en ? "Close" : "閉じる"}
          </>
        ) : (
          <>
            <Maximize size={14} aria-hidden /> {en ? "Full screen" : "全画面"}
          </>
        )}
      </button>
    </div>
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
