// 本に載せるデモの画像（zenn/embed/scripts/shoot.mjs が zenn/reference/images に撮ったもの）。
// Zenn の本は1章が50,000字までで、見本を html-embed で章に埋め込むと、同じ部品の章がいくつにも分かれる。
// 画像は章の字数をほとんど使わないので、デモの画面は画像で載せる。build-zenn.mjs と、章を作る2つのスクリプトから使う
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const IMAGES = path.join(ROOT, "zenn", "reference", "images");
// Zenn は、連携したリポジトリの直下の /images にある画像だけを本文に出す
export const IMAGE_BASE = "/images/mui-complete-manual";
// Zenn が受け取る画像は1つ3MBまで
export const IMAGE_MAX_BYTES = 3 * 1000 * 1000;

let index;
// デモの画像を出す記法。画像が無いデモ（描けなかったもの）は空の文字を返す。
// 画像は2倍の密度で撮ってあるので、幅を書いて元の大きさで出す
export function demoImage(id, alt) {
  index ??= JSON.parse(fs.readFileSync(path.join(IMAGES, "index.json"), "utf8"));
  const size = index[id];
  if (!size) return "";
  if (/[\[\]\n]/.test(alt)) throw new Error(`画像の説明に使えない文字があります: ${alt}`);
  const image = `![${alt}](${IMAGE_BASE}/${id}.png =${size.width}x)`;
  // 縦に長すぎるデモは、画面に見える範囲だけを撮ってある
  return size.clipped ? `${image}\n*縦に長いデモなので、上の${size.height}pxだけを載せています。*` : image;
}

// 章の本文が参照している画像（IMAGES からの相対の場所）
export function imagesIn(text) {
  const found = new Set();
  for (const m of text.matchAll(/\]\(\/images\/mui-complete-manual\/([^\s)]+\.png)/g)) found.add(m[1]);
  return [...found];
}
