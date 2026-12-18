#!/usr/bin/env tsx
/**
 * 記事ヒーロー画像を、プロンプトを書いた JSON から生成して
 * public/articles/<slug>.jpg (幅 1200px・JPEG) に保存する。
 *
 * generate-article-images.ts はプロンプトをスクリプト内に持つが、
 * こちらは記事を書いた側が出したプロンプトをそのまま流し込むためのもの。
 *
 * 使い方:
 *   npx tsx scripts/gen-article-hero.ts <targets.json> [slug...]
 *   targets.json = [{ "slug": "...", "prompt": "..." }, ...]
 *   slug を並べると、その記事だけ生成する。
 *
 * 必要環境変数: GEMINI_API_KEY (.env.local から読む)
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { experimental_generateImage as generateImage } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import sharp from "sharp";
import { GEMINI_IMAGE_MODEL } from "../src/lib/gemini-models";

const ENV_PATH = join(process.cwd(), ".env.local");
if (existsSync(ENV_PATH)) {
  for (const line of readFileSync(ENV_PATH, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_][A-Z0-9_]*)\s*=\s*(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

// 写真調で統一し、文字・ロゴ・流血を避ける。
const SUFFIX =
  ", realistic documentary nature photography, natural light, high quality, no text, no letters, no logos, no watermarks, no blood, no gore";

type Target = { slug: string; prompt: string };

async function main(): Promise<void> {
  const [file, ...only] = process.argv.slice(2);
  if (!file) {
    console.error("usage: gen-article-hero.ts <targets.json> [slug...]");
    process.exit(1);
  }
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set");
    process.exit(1);
  }
  const google = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });
  const all = JSON.parse(readFileSync(file, "utf8")) as Target[];
  const targets = only.length ? all.filter((t) => only.includes(t.slug)) : all;

  let failed = 0;
  for (const t of targets) {
    try {
      const result = await generateImage({
        model: google.image(GEMINI_IMAGE_MODEL),
        prompt: t.prompt + SUFFIX,
        aspectRatio: "16:9",
      });
      const buf = Buffer.from(result.image.base64, "base64");
      const out = await sharp(buf)
        .resize({ width: 1200, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toBuffer();
      writeFileSync(join(process.cwd(), "public", "articles", `${t.slug}.jpg`), out);
      console.log(`[ok] ${t.slug} ${(out.length / 1024).toFixed(0)} KB`);
    } catch (e) {
      failed++;
      console.error(`[ng] ${t.slug}: ${(e as Error).message}`);
    }
  }
  if (failed) process.exit(1);
}

main();
