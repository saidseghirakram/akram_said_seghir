import { useEffect, useRef } from "react";
import { clamp, gsap, reducedMotion } from "@/lib/motion";

const CAP = 0.711; // cap height of Roboto Flex, in em
const CAP_TOP = 0.1305; // gap above the caps when line-height is 1
const STOPS = [25, 100, 151];

type Props = {
  children: string;
  /** Tallest the capitals may get, in viewport height units. */
  maxVh?: number;
  className?: string;
  /** Letters rise in from below on first paint. */
  rise?: boolean;
};

/**
 * A word that always fills its line. Letters share one fixed width: the one
 * under the pointer stretches and its neighbours squeeze to make room.
 */
export function FlexWord({ children, maxVh = 40, className, rise = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = children.toUpperCase();

  useEffect(() => {
    const el = ref.current!;
    const letters = Array.from(el.children) as HTMLElement[];
    const n = letters.length;
    let widths: number[][] = [];
    let base: number[] = [];
    let W = 0;
    let gap = 0;
    let dead = false;
    let px = -1;
    let power = 0;
    let target = 0;
    let visible = true;
    const cur = new Float32Array(n);
    let settled = false;

    const place = () => {
      let sum = 0;
      const goal = base.map((b, i) => {
        // distance measured in letters, so the feel is the same at any size
        const mid = (i + 0.5) / n;
        const d = (px - mid) * Math.min(n, 9);
        const g = b * (1 + power * 1.9 * Math.exp(-d * d * 0.9));
        sum += g;
        return g;
      });
      const k = (W - gap * (n - 1)) / sum;
      let x = 0;
      let moving = Math.abs(target - power) > 0.002;
      goal.forEach((g, i) => {
        const to = g * k;
        if (!settled) cur[i] = to;
        const step = (to - cur[i]) * 0.16;
        if (Math.abs(step) > 0.02) moving = true;
        cur[i] += step;
        const box = cur[i];
        const [a, b, c] = widths[i];
        const wdth =
          box < b
            ? STOPS[0] + ((box - a) / (b - a || 1)) * 75
            : STOPS[1] + ((box - b) / (c - b || 1)) * 51;
        const v = clamp(wdth, 25, 151);
        const got = v < 100 ? a + ((v - 25) / 75) * (b - a) : b + ((v - 100) / 51) * (c - b);
        const s = letters[i].firstElementChild as HTMLElement;
        s.style.fontVariationSettings = `"wdth" ${v.toFixed(1)}, "wght" 1000`;
        letters[i].style.transform =
          `translateX(${x.toFixed(2)}px) scaleX(${got ? (box / got).toFixed(4) : 1})`;
        x += box + gap;
      });
      settled = true;
      return moving;
    };

    let running = false;
    const tick = () => {
      power += (target - power) * 0.12;
      if (!place()) {
        gsap.ticker.remove(tick);
        running = false;
      }
    };
    const wake = () => {
      if (!running && visible && widths.length) {
        running = true;
        gsap.ticker.add(tick);
      }
    };

    const measure = () => {
      if (dead) return;
      W = el.clientWidth;
      if (!W) return;
      const probe = document.createElement("span");
      probe.style.cssText =
        "position:absolute;visibility:hidden;white-space:pre;font-size:100px;line-height:1;letter-spacing:0";
      el.parentElement!.appendChild(probe);
      const em = letters.map((l) =>
        STOPS.map((s) => {
          probe.style.fontVariationSettings = `"wdth" ${s}, "wght" 1000`;
          probe.textContent = l.dataset.c!;
          return probe.getBoundingClientRect().width / 100;
        }),
      );
      probe.remove();
      const narrow = em.reduce((t, e) => t + e[0], 0);
      const fs = Math.min((innerHeight * maxVh) / 100 / CAP, W / (narrow * 1.3));
      gap = fs * 0.018;
      widths = em.map((e) => e.map((v) => v * fs));
      base = widths.map((v) => v[1]);
      el.style.fontSize = `${fs}px`;
      el.style.height = `${fs * CAP}px`;
      settled = false;
      place();
      if (el.style.opacity !== "1") {
        el.style.opacity = "1";
        if (rise && !reducedMotion())
          gsap.from(
            letters.map((l) => l.firstElementChild),
            {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: { amount: 0.25, from: "center" },
            },
          );
      }
    };

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width;
      target = 1;
      wake();
    };
    const leave = () => {
      target = 0;
      wake();
    };

    let fontReady = false;
    const begin = () => {
      fontReady = true;
      measure();
    };
    document.fonts.load('1000 100px "Roboto Flex"', text).then(begin, begin);
    let lastW = 0;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== lastW) {
        lastW = el.clientWidth;
        if (fontReady) measure();
      }
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      dead = true;
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [text, maxVh, rise]);

  return (
    <>
      <span className="sr-only">{children}</span>
      <span
        ref={ref}
        aria-hidden
        className={`relative block w-full select-none overflow-hidden ${className ?? ""}`}
        style={{ opacity: 0, height: `min(${maxVh}vh, 24vw)`, letterSpacing: 0 }}
      >
        {[...text].map((c, i) => (
          <span
            key={i}
            data-c={c}
            className="absolute left-0 top-0 origin-left whitespace-pre leading-none"
            style={{ marginTop: `-${CAP_TOP}em` }}
          >
            <span className="block will-change-transform">{c}</span>
          </span>
        ))}
      </span>
    </>
  );
}
