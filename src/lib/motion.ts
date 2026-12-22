import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

gsap.registerPlugin(useGSAP);
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const pad = (n: number) => String(n).padStart(2, "0");

/* One smooth scroller for the whole site, set by <SmoothScroll>. */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export function scrollToY(target: number | HTMLElement, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true });
    return;
  }
  const top =
    typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: "auto" });
}

/** Swap ink and paper everywhere, spreading from a point. */
export function flipColours(x: number, y: number) {
  const root = document.documentElement;
  const apply = () => {
    const on = root.classList.toggle("flip");
    try {
      localStorage.setItem("flip", on ? "1" : "0");
    } catch {
      /* private mode: the flip just won't be remembered */
    }
    window.dispatchEvent(new Event("flip"));
  };
  if (!document.startViewTransition || reducedMotion()) return apply();
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(apply);
  t.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        {
          duration: 800,
          easing: "cubic-bezier(0.76, 0, 0.18, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {
      /* transition skipped: colours have still flipped */
    });
}
