import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { gsap } from "@/lib/motion";

/** A dot that trails the pointer and says what the thing under it does (data-tag). */
export function Tag() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const [on, setOn] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOn(false), [path]);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(ref.current, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(ref.current, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tag]")?.dataset.tag;
      setOn(!!t);
      if (t) setText(t);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div
        className="grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-paper bg-ink text-center transition-[scale] duration-500 ease-out-expo"
        style={{ scale: on ? "1" : "0" }}
      >
        <span className="type-label px-2 text-paper">{text}</span>
      </div>
    </div>
  );
}
