import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DESKTOP = path.join(ROOT, 'public', 'frames', 'desktop');
const OUT_MOBILE = path.join(ROOT, 'public', 'frames', 'mobile');

fs.mkdirSync(OUT_DESKTOP, { recursive: true });
fs.mkdirSync(OUT_MOBILE, { recursive: true });

// Exact website ivory background: #FBF7EF
const TARGET_R = 251;
const TARGET_G = 247;
const TARGET_B = 239;

const DESKTOP_W = 1200;
const DESKTOP_H = 720;
const MOBILE_W = 720;
const MOBILE_H = 432;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Smooth monotonic studio tone curve per channel:
 * Maps shadow 0 -> 0, studio background `bgVal` -> `targetVal`, and 255 -> 255
 * with zero threshold steps (eliminates JPEG block posterization).
 */
function buildChannelLUT(bgVal, targetVal) {
  const lut = new Uint8Array(256);
  const gain = targetVal / Math.max(1, bgVal);
  for (let i = 0; i < 256; i++) {
    // Gentle midtone-to-background lift that smoothly rolls off above bgVal so highlights stay crisp
    if (i <= bgVal) {
      // Smooth blend from linear at darks (preserve rich browns) to targetVal at bgVal
      const t = i / bgVal;
      const liftFactor = 1 + (gain - 1) * Math.pow(t, 1.45);
      lut[i] = Math.round(clamp(i * liftFactor, 0, targetVal));
    } else {
      // Smoothly map [bgVal..255] -> [targetVal..255]
      const t = (i - bgVal) / Math.max(1, 255 - bgVal);
      lut[i] = Math.round(clamp(targetVal + t * (255 - targetVal), 0, 255));
    }
  }
  return lut;
}

async function processSourceFrame(filename) {
  const { data, info } = await sharp(path.join(ROOT, filename))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;

  // Measure the studio background tone right next to the dish (x: 160..215, y: 80..320)
  // so the immediate studio backdrop around the handi matches #FBF7EF accurately.
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let count = 0;
  for (let y = 90; y < 310; y += 4) {
    for (let x = 155; x <= 215; x += 4) {
      const idx = (y * w + x) * 4;
      sumR += data[idx];
      sumG += data[idx + 1];
      sumB += data[idx + 2];
      count++;
    }
  }
  const bgR = sumR / count;
  const bgG = sumG / count;
  const bgB = sumB / count;

  const lutR = buildChannelLUT(bgR, TARGET_R);
  const lutG = buildChannelLUT(bgG, TARGET_G);
  const lutB = buildChannelLUT(bgB, TARGET_B);

  const out = Buffer.alloc(w * h * 4);
  const cx = w * 0.5;
  const cy = h * 0.51;

  for (let y = 0; y < h; y++) {
    const ny = (y - cy) / (h * 0.51);
    // Keep top/bottom margins feathered cleanly into #FBF7EF
    const topFade = smoothstep(0, 14, y);
    const bottomFade = smoothstep(0, 10, h - 1 - y);

    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = lutR[data[idx]];
      const g = lutG[data[idx + 1]];
      const b = lutB[data[idx + 2]];

      // Pure elliptical radial fade (zero rectangular borders!)
      // Dish + handles + raita live inside |x - cx| <= 200 (nx <= 0.62) and |y - cy| <= 215
      const nx = (x - cx) / (w * 0.37);
      const radial = Math.sqrt(nx * nx + ny * ny);
      const radialMask = 1 - smoothstep(0.68, 1.04, radial);

      // Cleanly erase bottom-right Gemini sparkle (around x: 695..765, y: 345..410)
      const wmMask =
        x > 640 && y > 315
          ? 1 - smoothstep(0, 1, Math.min((x - 640) / 40, (y - 315) / 40))
          : 1;

      const alpha = clamp(radialMask * topFade * bottomFade * wmMask, 0, 1);

      out[idx] = Math.round(r * alpha + TARGET_R * (1 - alpha));
      out[idx + 1] = Math.round(g * alpha + TARGET_G * (1 - alpha));
      out[idx + 2] = Math.round(b * alpha + TARGET_B * (1 - alpha));
      out[idx + 3] = 255;
    }
  }

  const dishW = 1152;
  const dishH = 648;
  const padX = Math.floor((DESKTOP_W - dishW) / 2);
  const padY = Math.floor((DESKTOP_H - dishH) / 2);

  const desktopBuf = await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .resize(dishW, dishH, { kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 0.5 })
    .extend({
      top: padY,
      bottom: DESKTOP_H - dishH - padY,
      left: padX,
      right: DESKTOP_W - dishW - padX,
      background: { r: TARGET_R, g: TARGET_G, b: TARGET_B, alpha: 1 },
    })
    .webp({ quality: 86, effort: 4 })
    .toBuffer();

  return desktopBuf;
}

function buildTimeline() {
  const timeline = [];
  for (let i = 0; i < 22; i++) {
    timeline.push(Math.round((i / 21) * 29));
  }
  for (let src = 30; src <= 93; src++) {
    timeline.push(src);
  }
  const peakHold = [93, 93, 92, 91, 90, 90, 91, 92, 93, 93, 93, 92, 91, 91, 92, 93, 93, 93];
  timeline.push(...peakHold);

  for (let i = 0; i < 41; i++) {
    const t = i / 40;
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const src = Math.round(92 * (1 - eased));
    timeline.push(src);
  }
  return timeline;
}

async function main() {
  const allSrcFiles = fs
    .readdirSync(ROOT)
    .filter((f) => /^frame_\d+.*\.jpg$/.test(f))
    .sort();

  const timeline = buildTimeline();
  console.log(`Source files found: ${allSrcFiles.length}. Generating ${timeline.length} desktop frames & ${Math.ceil(timeline.length / 2)} mobile frames...`);

  const uniqueIndices = [...new Set(timeline)];
  const desktopCache = new Map();

  for (let i = 0; i < uniqueIndices.length; i++) {
    const idx = uniqueIndices[i];
    const filename = allSrcFiles[idx];
    const buf = await processSourceFrame(filename);
    desktopCache.set(idx, buf);
    if ((i + 1) % 20 === 0 || i === uniqueIndices.length - 1) {
      console.log(`Processed unique source ${i + 1}/${uniqueIndices.length}`);
    }
  }

  for (let f = 0; f < timeline.length; f++) {
    const srcIdx = timeline[f];
    const outName = `frame_${String(f).padStart(3, '0')}.webp`;
    fs.writeFileSync(path.join(OUT_DESKTOP, outName), desktopCache.get(srcIdx));
  }

  let mobileCount = 0;
  for (let f = 0; f < timeline.length; f += 2) {
    const srcIdx = timeline[f];
    const outName = `frame_${String(mobileCount).padStart(3, '0')}.webp`;
    const mobileBuf = await sharp(desktopCache.get(srcIdx))
      .resize(MOBILE_W, MOBILE_H, { kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 82, effort: 4 })
      .toBuffer();
    fs.writeFileSync(path.join(OUT_MOBILE, outName), mobileBuf);
    mobileCount++;
  }

  const manifest = {
    background: '#FBF7EF',
    desktop: { count: timeline.length, width: DESKTOP_W, height: DESKTOP_H, path: '/frames/desktop' },
    mobile: { count: mobileCount, width: MOBILE_W, height: MOBILE_H, path: '/frames/mobile' },
  };
  fs.writeFileSync(path.join(ROOT, 'public', 'frames', 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Done!', manifest);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
