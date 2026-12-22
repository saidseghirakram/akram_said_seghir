/** A formation is n dots stored as [x, y, radius] in CSS pixels. */
export type Formation = Float32Array;

const cache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string) {
  let p = cache.get(src);
  if (!p) {
    p = new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = rej;
      img.src = src;
    });
    cache.set(src, p);
  }
  return p;
}

/** Deterministic pseudo-random, so layouts are stable between resizes. */
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Box = { x: number; y: number; w: number; h: number };

/** Halftone: sample darkness on a 45° screen and turn it into dot sizes. */
export function halftone(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  box: Box,
  gap: number,
): number[] {
  const w = Math.max(1, Math.round(box.w));
  const h = Math.max(1, Math.round(box.h));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  draw(ctx, w, h);
  const px = ctx.getImageData(0, 0, w, h).data;
  const out: number[] = [];
  const row = gap / 2;
  for (let j = 0; j * row < h; j++) {
    for (let x = j % 2 ? gap / 2 : 0; x < w; x += gap) {
      const y = j * row;
      const dark = 1 - px[(Math.floor(y) * w + Math.floor(x)) * 4] / 255;
      if (dark < 0.06) continue;
      out.push(box.x + x, box.y + y, Math.sqrt(dark) * gap * 0.41);
    }
  }
  return out;
}

export async function imageDots(src: string, box: Box, gap: number) {
  const img = await loadImage(src);
  return halftone((ctx, w, h) => ctx.drawImage(img, 0, 0, w, h), box, gap);
}

export function textDots(text: string, box: Box, gap: number, font = "900 100px Arial") {
  return halftone(
    (ctx, w, h) => {
      ctx.font = font;
      const m = ctx.measureText(text);
      const tw = m.width;
      const th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const s = Math.min(w / tw, h / th);
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);
      ctx.fillStyle = "#000";
      ctx.fillText(text, -tw / 2, m.actualBoundingBoxAscent - th / 2);
    },
    box,
    gap,
  );
}

/** Spread points over exactly n slots in a shuffled order; spare dots hide at radius 0. */
export function fit(points: number[], n: number): Formation {
  const out = new Float32Array(n * 3);
  const m = points.length / 3;
  if (!m) return out;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => rand(a) - rand(b));
  for (let i = 0; i < n; i++) {
    const k = m > n ? Math.floor((i * m) / n) : i % m;
    const s = order[i] * 3;
    out[s] = points[k * 3];
    out[s + 1] = points[k * 3 + 1];
    out[s + 2] = i < m ? points[k * 3 + 2] : 0;
  }
  return out;
}

/** n dots packed into a disc like seeds in a sunflower. */
export function disc(cx: number, cy: number, radius: number, n: number, solid = 1): number[] {
  const out: number[] = [];
  const r = (radius / Math.sqrt(n)) * solid;
  for (let i = 0; i < n; i++) {
    const a = i * 2.399963;
    const d = radius * Math.sqrt((i + 0.5) / n);
    out.push(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r);
  }
  return out;
}
