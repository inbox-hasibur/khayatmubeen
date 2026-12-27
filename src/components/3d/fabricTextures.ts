import * as THREE from "three";
import type { FabricWeave } from "@/lib/catalog";

const bumpCache = new Map<string, THREE.CanvasTexture>();
const embroideryCache = new Map<string, THREE.CanvasTexture>();

export function getFabricBumpTexture(weave: FabricWeave): THREE.CanvasTexture {
  const existing = bumpCache.get(weave);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  if (weave === "toyobo") {
    // Ultra-fine silky plain weave with delicate luster grid
    for (let y = 0; y < size; y += 2) {
      for (let x = 0; x < size; x += 2) {
        const checker = ((x + y) / 2) % 2 === 0;
        const v = checker ? 148 : 114;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    // Subtle micro-thread variations
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
      ctx.fillRect(x, y, 6, 1);
    }
  } else if (weave === "poplin") {
    // Crisp horizontal ribbed Swiss poplin weave
    for (let y = 0; y < size; y += 4) {
      ctx.fillStyle = "#a8a8a8";
      ctx.fillRect(0, y, size, 2);
      ctx.fillStyle = "#626262";
      ctx.fillRect(0, y + 2, size, 2);
    }
    for (let x = 0; x < size; x += 3) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(x, 0, 1, size);
    }
  } else if (weave === "twill") {
    // Diagonal smooth Japanese twill
    ctx.strokeStyle = "#b0b0b0";
    ctx.lineWidth = 2;
    for (let i = -size; i < size * 2; i += 6) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(50,50,50,0.4)";
    ctx.lineWidth = 1.5;
    for (let i = -size + 3; i < size * 2; i += 6) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
  } else if (weave === "wool") {
    // Rich brushed Italian merino wool with diagonal grain & soft fibers
    ctx.strokeStyle = "#b8b8b8";
    ctx.lineWidth = 3;
    for (let i = -size; i < size * 2; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
    for (let i = 0; i < 3200; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const v = Math.floor(85 + Math.random() * 90);
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.fillRect(x, y, 2, 2);
    }
  } else if (weave === "linen") {
    // Organic coastal linen slub weave
    for (let y = 0; y < size; y += 5) {
      const v = 115 + Math.floor(Math.sin(y * 0.7) * 28);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, size, 3);
    }
    for (let x = 0; x < size; x += 6) {
      const v = 135 + Math.floor(Math.cos(x * 0.5) * 24);
      ctx.fillStyle = `rgba(${v},${v},${v},0.55)`;
      ctx.fillRect(x, 0, 3, size);
    }
    // Characteristic linen slubs
    for (let i = 0; i < 180; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = i % 2 === 0 ? "rgba(240,240,240,0.45)" : "rgba(50,50,50,0.4)";
      if (i % 2 === 0) ctx.fillRect(x, y, 16 + Math.random() * 20, 2);
      else ctx.fillRect(x, y, 2, 14 + Math.random() * 18);
    }
  } else if (weave === "herringbone") {
    // Executive British chevron herringbone
    const colW = 16;
    ctx.lineWidth = 2;
    for (let col = 0; col < size / colW; col++) {
      const x0 = col * colW;
      const flip = col % 2 === 0;
      for (let y = -colW; y < size + colW; y += 6) {
        ctx.strokeStyle = y % 12 === 0 ? "#c4c4c4" : "#565656";
        ctx.beginPath();
        if (flip) {
          ctx.moveTo(x0, y);
          ctx.lineTo(x0 + colW, y + colW * 0.6);
        } else {
          ctx.moveTo(x0, y + colW * 0.6);
          ctx.lineTo(x0 + colW, y);
        }
        ctx.stroke();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(weave === "toyobo" || weave === "poplin" ? 18 : 12, weave === "toyobo" ? 26 : 18);
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  bumpCache.set(weave, texture);
  return texture;
}

export function getEmbroideryTexture(
  baseHex: string,
  threadHex: string
): THREE.CanvasTexture {
  const key = `${baseHex}-${threadHex}`;
  const existing = embroideryCache.get(key);
  if (existing) return existing;

  const w = 128;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  // Outer borders
  ctx.fillStyle = threadHex;
  ctx.fillRect(8, 0, 5, h);
  ctx.fillRect(w - 13, 0, 5, h);
  ctx.fillRect(20, 0, 2, h);
  ctx.fillRect(w - 22, 0, 2, h);

  // Delicate center seam
  ctx.fillStyle = "rgba(0,0,0,0.12)";
  ctx.fillRect(w / 2 - 1, 0, 2, h);

  // Traditional Omani geometric diamond Sanjaf stitch pattern
  ctx.strokeStyle = threadHex;
  ctx.lineWidth = 2.5;
  for (let y = 16; y < h; y += 28) {
    // Left column diamonds
    ctx.beginPath();
    ctx.moveTo(34, y);
    ctx.lineTo(44, y + 10);
    ctx.lineTo(34, y + 20);
    ctx.lineTo(24, y + 10);
    ctx.closePath();
    ctx.stroke();

    // Right column diamonds
    ctx.beginPath();
    ctx.moveTo(w - 34, y);
    ctx.lineTo(w - 24, y + 10);
    ctx.lineTo(w - 34, y + 20);
    ctx.lineTo(w - 44, y + 10);
    ctx.closePath();
    ctx.stroke();

    // Tiny center dot
    ctx.fillStyle = threadHex;
    ctx.beginPath();
    ctx.arc(34, y + 10, 2.2, 0, Math.PI * 2);
    ctx.arc(w - 34, y + 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Decorative scalloped border teeth
  ctx.fillStyle = threadHex;
  for (let y = 0; y < h; y += 12) {
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(2, y + 6);
    ctx.lineTo(8, y + 12);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w - 8, y);
    ctx.lineTo(w - 2, y + 6);
    ctx.lineTo(w - 8, y + 12);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  embroideryCache.set(key, texture);
  return texture;
}
