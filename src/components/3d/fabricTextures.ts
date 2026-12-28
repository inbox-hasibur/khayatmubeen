import * as THREE from "three";
import type { FabricWeave } from "@/lib/catalog";

export interface FabricPBRSet {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  colorMap: THREE.CanvasTexture;
}

export interface EmbroideryPBRSet {
  colorMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
}

const pbrCache = new Map<string, FabricPBRSet>();
const embroideryCache = new Map<string, EmbroideryPBRSet>();

/** Deterministic pseudo-random for crisp repeatable textile weaves */
function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates a real tangent-space Normal Map from a grayscale height array using a Sobel kernel.
 * This produces genuine directional fiber highlights under studio softbox IBL lighting.
 */
function heightToNormalTexture(
  height: Float32Array,
  size: number,
  strength: number,
  repeatX: number,
  repeatY: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const d = img.data;

  const sample = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return height[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Sobel gradient
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;

      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);
      const idx = (y * size + x) * 4;
      d[idx] = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round(((-dy * invLen) * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function getFabricPBRSet(weave: FabricWeave): FabricPBRSet {
  const existing = pbrCache.get(weave);
  if (existing) return existing;

  const size = 256;
  const height = new Float32Array(size * size);
  const rough = new Float32Array(size * size);
  const albedo = new Float32Array(size * size);
  const rand = seededRand(
    weave === "toyobo"
      ? 11
      : weave === "poplin"
      ? 23
      : weave === "twill"
      ? 37
      : weave === "wool"
      ? 53
      : weave === "linen"
      ? 71
      : 89
  );

  // Precompute yarn thickness variations for organic realism
  const rowJitter = new Float32Array(size);
  const colJitter = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    rowJitter[i] = (rand() - 0.5) * 0.16;
    colJitter[i] = (rand() - 0.5) * 0.16;
  }

  let strength = 2.6;
  let repeatX = 16;
  let repeatY = 24;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      let h = 0.5;
      let r = 0.6;
      let a = 0.96;

      if (weave === "toyobo") {
        // Ultra-fine silky plain weave (cool-touch Gulf luster)
        const warp = Math.sin((x / 2) * Math.PI) * 0.5 + 0.5;
        const weft = Math.sin((y / 2) * Math.PI) * 0.5 + 0.5;
        const over = ((Math.floor(x / 2) + Math.floor(y / 2)) & 1) === 0;
        h = over ? 0.55 + warp * 0.25 : 0.45 - weft * 0.2;
        h += (rand() - 0.5) * 0.05;
        r = over ? 0.44 : 0.6;
        a = over ? 1.0 : 0.96;
        strength = 1.9;
        repeatX = 24;
        repeatY = 34;
      } else if (weave === "poplin") {
        // Crisp ribbed Swiss cotton poplin
        const rib = Math.sin((y / 4) * Math.PI * 2) * 0.5 + 0.5;
        const fineX = Math.sin((x / 2.2) * Math.PI * 2) * 0.5 + 0.5;
        h = 0.28 + rib * 0.52 + fineX * 0.12 + rowJitter[y] * 0.25;
        r = 0.42 + (1 - rib) * 0.26;
        a = 0.93 + rib * 0.07;
        strength = 2.5;
        repeatX = 20;
        repeatY = 28;
      } else if (weave === "twill") {
        // Smooth diagonal Japanese twill
        const diag = Math.sin(((x + y) / 6) * Math.PI * 2) * 0.5 + 0.5;
        const micro = Math.sin(((x - y) / 3) * Math.PI * 2) * 0.1;
        h = 0.22 + diag * 0.64 + micro + rowJitter[y] * 0.2;
        r = 0.52 + (1 - diag) * 0.28;
        a = 0.92 + diag * 0.08;
        strength = 2.8;
        repeatX = 18;
        repeatY = 26;
      } else if (weave === "wool") {
        // Brushed Italian merino wool with melange fiber texture
        const diag = Math.sin(((x + y * 1.1) / 7) * Math.PI * 2) * 0.5 + 0.5;
        const nap = (rand() - 0.5) * 0.42;
        h = 0.35 + diag * 0.35 + nap * 0.45 + (rowJitter[y] + colJitter[x]) * 0.35;
        r = 0.78 + (rand() - 0.5) * 0.16;
        a = 0.86 + diag * 0.1 + (rand() - 0.5) * 0.08;
        strength = 3.2;
        repeatX = 14;
        repeatY = 20;
      } else if (weave === "linen") {
        // Organic coastal linen slub weave
        const warp = Math.sin((x / 6) * Math.PI * 2) * 0.5 + 0.5;
        const weft = Math.sin((y / 6) * Math.PI * 2) * 0.5 + 0.5;
        const slub = Math.max(Math.abs(rowJitter[y]), Math.abs(colJitter[x])) * 2.2;
        h = 0.2 + (warp * 0.35 + weft * 0.35) + slub * 0.3 + (rand() - 0.5) * 0.14;
        r = 0.8 + (1 - warp * weft) * 0.14;
        a = 0.88 + warp * 0.06 + weft * 0.05 - slub * 0.07;
        strength = 3.8;
        repeatX = 13;
        repeatY = 18;
      } else if (weave === "herringbone") {
        // Executive British chevron herringbone
        const colW = 16;
        const col = Math.floor(x / colW);
        const flip = (col & 1) === 0 ? 1 : -1;
        const phase = ((x % colW) * flip + y) / 5.5;
        const ridge = Math.sin(phase * Math.PI * 2) * 0.5 + 0.5;
        h = 0.2 + ridge * 0.65 + (rand() - 0.5) * 0.12;
        r = 0.58 + (1 - ridge) * 0.3;
        a = 0.86 + ridge * 0.14;
        strength = 3.4;
        repeatX = 14;
        repeatY = 20;
      }

      height[i] = Math.max(0, Math.min(1, h));
      rough[i] = Math.max(0.25, Math.min(0.98, r));
      albedo[i] = Math.max(0.75, Math.min(1.0, a));
    }
  }

  const normalMap = heightToNormalTexture(height, size, strength, repeatX, repeatY);

  // Roughness canvas
  const rCanvas = document.createElement("canvas");
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext("2d")!;
  const rImg = rCtx.createImageData(size, size);

  // Color micro-modulation canvas (multiplied with material.color)
  const cCanvas = document.createElement("canvas");
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext("2d")!;
  const cImg = cCtx.createImageData(size, size);

  for (let i = 0; i < size * size; i++) {
    const rv = Math.round(rough[i] * 255);
    const av = Math.round(albedo[i] * 255);
    const idx = i * 4;
    rImg.data[idx] = rv;
    rImg.data[idx + 1] = rv;
    rImg.data[idx + 2] = rv;
    rImg.data[idx + 3] = 255;

    cImg.data[idx] = av;
    cImg.data[idx + 1] = av;
    cImg.data[idx + 2] = av;
    cImg.data[idx + 3] = 255;
  }

  rCtx.putImageData(rImg, 0, 0);
  cCtx.putImageData(cImg, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = 4;

  const colorMap = new THREE.CanvasTexture(cCanvas);
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(repeatX, repeatY);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 4;

  const set: FabricPBRSet = { normalMap, roughnessMap, colorMap };
  pbrCache.set(weave, set);
  return set;
}

export function getEmbroideryPBRSet(
  baseHex: string,
  threadHex: string
): EmbroideryPBRSet {
  const key = `${baseHex}-${threadHex}`;
  const existing = embroideryCache.get(key);
  if (existing) return existing;

  const w = 256;
  const h = 1024;
  const cCanvas = document.createElement("canvas");
  cCanvas.width = w;
  cCanvas.height = h;
  const ctx = cCanvas.getContext("2d")!;

  // Raised stitch height canvas (for embroidery normal map!)
  const hCanvas = document.createElement("canvas");
  hCanvas.width = w;
  hCanvas.height = h;
  const hCtx = hCanvas.getContext("2d")!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  hCtx.fillStyle = "#282828";
  hCtx.fillRect(0, 0, w, h);

  const drawBoth = (drawFn: (g: CanvasRenderingContext2D, isHeight: boolean) => void) => {
    drawFn(ctx, false);
    drawFn(hCtx, true);
  };

  drawBoth((g, isH) => {
    g.fillStyle = isH ? "#d8d8d8" : threadHex;
    // Outer twin piping borders
    g.fillRect(14, 0, 10, h);
    g.fillRect(w - 24, 0, 10, h);
    g.fillRect(38, 0, 4, h);
    g.fillRect(w - 42, 0, 4, h);

    // Center placket seam shadow
    g.fillStyle = isH ? "#0d0d0d" : "rgba(0,0,0,0.18)";
    g.fillRect(w / 2 - 2, 0, 4, h);

    // Omani geometric diamond Sanjaf stitchwork
    g.strokeStyle = isH ? "#f5f5f5" : threadHex;
    g.lineWidth = 4.5;
    for (let y = 26; y < h; y += 52) {
      // Left diamonds
      g.beginPath();
      g.moveTo(70, y);
      g.lineTo(90, y + 18);
      g.lineTo(70, y + 36);
      g.lineTo(50, y + 18);
      g.closePath();
      g.stroke();

      // Right diamonds
      g.beginPath();
      g.moveTo(w - 70, y);
      g.lineTo(w - 50, y + 18);
      g.lineTo(w - 70, y + 36);
      g.lineTo(w - 90, y + 18);
      g.closePath();
      g.stroke();

      // Raised satin center beads
      g.fillStyle = isH ? "#ffffff" : threadHex;
      g.beginPath();
      g.arc(70, y + 18, 4.5, 0, Math.PI * 2);
      g.arc(w - 70, y + 18, 4.5, 0, Math.PI * 2);
      g.fill();

      // Fine diagonal stitch ticks
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(28, y + 10);
      g.lineTo(36, y + 26);
      g.moveTo(w - 28, y + 10);
      g.lineTo(w - 36, y + 26);
      g.stroke();
      g.lineWidth = 4.5;
    }

    // Scalloped heritage outer border teeth
    g.fillStyle = isH ? "#ececec" : threadHex;
    for (let y = 0; y < h; y += 22) {
      g.beginPath();
      g.moveTo(14, y);
      g.lineTo(3, y + 11);
      g.lineTo(14, y + 22);
      g.fill();

      g.beginPath();
      g.moveTo(w - 14, y);
      g.lineTo(w - 3, y + 11);
      g.lineTo(w - 14, y + 22);
      g.fill();
    }
  });

  const colorMap = new THREE.CanvasTexture(cCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.ClampToEdgeWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.anisotropy = 8;

  // Compute height buffer for embroidery normal map
  const raw = hCtx.getImageData(0, 0, w, h).data;
  const heightArr = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) heightArr[i] = raw[i * 4] / 255;

  // Lightweight rectangular normal map canvas for 256x1024
  const nCanvas = document.createElement("canvas");
  nCanvas.width = w;
  nCanvas.height = h;
  const nCtx = nCanvas.getContext("2d")!;
  const nImg = nCtx.createImageData(w, h);
  const strength = 3.2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(w - 1, x + 1);
      const ym = (y - 1 + h) % h;
      const yp = (y + 1) % h;
      const dx = (heightArr[y * w + xp] - heightArr[y * w + xm]) * strength;
      const dy = (heightArr[yp * w + x] - heightArr[ym * w + x]) * strength;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const idx = (y * w + x) * 4;
      nImg.data[idx] = Math.round((-dx * inv * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.round((-dy * inv * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.round((inv * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(nCanvas);
  normalMap.wrapS = THREE.ClampToEdgeWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.anisotropy = 8;

  const set: EmbroideryPBRSet = { colorMap, normalMap };
  embroideryCache.set(key, set);
  return set;
}
