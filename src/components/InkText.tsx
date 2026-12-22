import { Fragment, useRef } from "react";
import { clamp, ScrollTrigger, useGSAP } from "@/lib/motion";

/** A sentence set in dots that turns to solid ink word by word as you scroll. */
export function InkText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");

  useGSAP(
    () => {
      const els = Array.from(ref.current!.querySelectorAll<HTMLElement>(".ink-word > span"));
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 85%",
        end: "bottom 45%",
        onUpdate: (s) =>
          els.forEach((el, i) =>
            el.style.setProperty("--p", clamp(s.progress * (els.length + 2) - i).toFixed(3)),
          ),
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="ink-word">
            {w}
            <span aria-hidden>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}
