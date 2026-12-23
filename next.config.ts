import type { NextConfig } from "next";

const SEO_REDIRECT_SLUGS = [
  "bear-map",
  "kuma-map",
  "kumamori-map",
  "kumamorimap",
  "camping-safety",
  "hiking-safety",
  "mountain-safety",
  "outdoor-safety",
];

const nextConfig: NextConfig = {
  // dev サーバーに LAN (実機スマホ) からアクセスする際の許可ホスト。
  // 本番ビルドには影響しない。
  allowedDevOrigins: ["192.168.11.57", "192.168.11.27", "192.168.11.0/24"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdnjs.cloudflare.com" },
      // Wikipedia REST API 経由で取得した観光地画像のホスト。
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  // sightings.json は public/data/ から CDN 経由で runtime fetch する設計に
  // 切り替えたため、API 関数バンドルへの同梱は廃止。
  // これにより
  //   1. Vercel の関数バンドルが軽くなり cold start が短縮
  //   2. sharp9110-flash / news-flash の高頻度 commit でも
  //      関数を再ビルドせず最新 sightings.json を使える
  // 動作: src/lib/sightings-cache.ts の readBundledSnapshot が
  // ${VERCEL_URL}/data/sightings.json を fetch する。
  async redirects() {
    return [
      ...SEO_REDIRECT_SLUGS.map((slug) => ({
        source: `/${slug}`,
        destination: "/",
        permanent: true,
      })),
      { source: "/map", destination: "/", permanent: true },
      // LINE 通知内の「対策グッズ」CTA 用の短縮リンク。1 行に収めるため短くし、
      // 送客計測の src=line はリダイレクト先で付与する。掲載先を差し替えられるよう
      // 恒久ではなく一時 (307)。
      { source: "/gear", destination: "/products?src=line", permanent: false },
      // /sources は /credits に統合済み。Search Console の
      // 「代替ページ」検出を抑えるため permanent (308) で渡す。
      // 旧バックリンクからのアクセスを正規 URL (/credits) に集約する。
      { source: "/sources", destination: "/credits", permanent: true },
      // 2026-12 メニュー整理で廃止した「学ぶ」の下位ページ。
      // 学ぶは /learn の1ページに統合(身を守る・記事・研究・政府の発表)。記事のテーマ一覧は /articles。
      { source: "/learn/know", destination: "/articles", permanent: true },
      { source: "/learn/latest", destination: "/learn", permanent: true },
      { source: "/learn/safety", destination: "/learn", permanent: true },
      // 2026-12-23 自治体向けの「野生動物の被害と対策計画」を一般向けの市町村ページの下から
      // 自治体向けの場所 (/for-gov/wildlife) へ移した。
      { source: "/place/:pref/:muni/wildlife", destination: "/for-gov/wildlife/:pref/:muni", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // 注: 以前あった全パス `X-Robots-Tag: index, follow` は削除。index はデフォルト
          // 挙動で冗長な上、0 件市町村ページの per-page noindex (meta robots) と HTTP
          // ヘッダーが衝突し、剪定が効かなくなるため。indexability は各ページの
          // metadata.robots で制御する。
        ],
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/data/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
