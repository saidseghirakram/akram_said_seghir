import { useEffect, useRef, useState } from "react";
import { halftone, loadImage } from "@/lib/dots";

/** Pull the edge across: dots on one side, photograph on the other. */
export function Portrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cut, setCut] = useState(38);

  useEffect(() => {
    const c = canvas.current!;
    let dead = false;
    const draw = async () => {
      const img = await loadImage("/portrait-cut.png");
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (dead || !w) return;
      const dpr = Math.min(devicePixelRatio, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      const ctx = c.getContext("2d")!;
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#000";
      const pts = halftone(
        (k, kw) => {
          // Same crop as the photograph's object-position, so the halves line up.
          const full = (img.height * kw) / img.width;
          k.drawImage(img, 0, (h - full) * 0.25, kw, full);
        },
        { x: 0, y: 0, w, h },
        Math.max(6, w / 62),
      );
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 3) {
        ctx.moveTo(pts[i] + pts[i + 2] * 1.25, pts[i + 1]);
        ctx.arc(pts[i], pts[i + 1], pts[i + 2] * 1.25, 0, 7);
      }
      ctx.fill();
    };
    const ro = new ResizeObserver(() => void draw());
    ro.observe(c);
    return () => {
      dead = true;
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative aspect-[1/1.414] w-full overflow-hidden border-[1.5px] border-black bg-white">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      <img
        src="/myphoto.jpg"
        alt="Akram Said Seghir"
        className="mono absolute inset-0 h-full w-full object-cover brightness-125"
        style={{ objectPosition: "50% 25%", clipPath: `inset(0 0 0 ${cut}%)` }}
      />
      <span
        aria-hidden
        className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white"
        style={{ left: `${cut}%` }}
      >
        <span className="absolute left-1/2 top-[82%] grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-black bg-white text-xl text-black">
          ↔
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={cut}
        onChange={(e) => setCut(Number(e.target.value))}
        aria-label="Compare halftone and photograph"
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
