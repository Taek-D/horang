#!/usr/bin/env node
/**
 * Convert public/og-image.svg → public/og-image.png (1200x630)
 * Run: node scripts/generate-og-png.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const svgPath = resolve(root, "public/og-image.svg");
const pngPath = resolve(root, "public/og-image.png");

if (!existsSync(svgPath)) {
  console.error(`[og] SVG not found: ${svgPath}`);
  process.exit(1);
}

const svg = readFileSync(svgPath);

const png = await sharp(svg, { density: 300 })
  .resize(1200, 630, { fit: "cover" })
  .png({ quality: 90 })
  .toBuffer();

writeFileSync(pngPath, png);
console.log(`[og] Generated ${pngPath} (${png.length} bytes)`);
