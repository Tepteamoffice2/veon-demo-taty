// One-off preparation of the client's product photos: white field trimmed, tilted machine set upright,
// so every machine stands on the same baseline. Usage: node scripts/prepare-images.mjs <source-dir>
import sharp from "sharp";
import path from "node:path";
const src = process.argv[2];
const out = "src/assets/machines";
const names = ["tour2", "archer5", "archer", "archer2", "hrk", "luma", "elva", "tidal"];

// Turns the light neutral field (and the soft floor shadow) connected to the border into pure white.
async function clearField(img, limit) {
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p]) continue;
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    const min = Math.min(r, g, b), max = Math.max(r, g, b);
    if (min < limit || max - min > 24) continue;
    seen[p] = 1;
    data[p * 3] = data[p * 3 + 1] = data[p * 3 + 2] = 255;
    const x = p % w, y = (p / w) | 0;
    if (x) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (y) stack.push(p - w);
    if (y < h - 1) stack.push(p + w);
  }
  return sharp(data, { raw: { width: w, height: h, channels: 3 } });
}

for (const n of names) {
  const flat = sharp(await sharp(path.join(src, `${n}.webp`)).flatten({ background: "#fff" }).png().toBuffer())
    .extend({ top: 4, bottom: 4, left: 4, right: 4, background: "#fff" });
  let img = sharp(await (await clearField(sharp(await flat.png().toBuffer()), n === "archer" ? 225 : 244)).png().toBuffer());
  if (n === "archer") {
    // Upright, without the floor shadow of the original tilted shot (outline in 1/1000 of the rotated frame).
    const turned = await img.rotate(-33.8, { background: "#fff" }).png().toBuffer();
    const { width: w } = await sharp(turned).metadata();
    const mask = `<svg width="${w}" height="${w}" viewBox="0 0 1000 1000"><path fill="#fff" d="M581 480V798L545 826L500 832L435 829L400 850V1000H1000V480Z"/></svg>`;
    img = sharp(await sharp(turned).composite([{ input: Buffer.from(mask) }]).png().toBuffer());
  }
  const info = await img.trim({ background: "#fff", threshold: 14 }).webp({ quality: 92 }).toFile(`${out}/${n}.webp`);
  console.log(n, info.width, info.height);
}
