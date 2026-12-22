import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { DotField } from "@/components/DotField";
import { fit, textDots } from "@/lib/dots";
import { gsap } from "@/lib/motion";

const COUNT = 7000;

export function Lost() {
  const shape = useRef({ current: 0 });
  return (
    <main className="relative h-svh overflow-hidden">
      <DotField
        count={COUNT}
        progress={shape.current}
        reach={150}
        className="absolute inset-0 h-full w-full"
        build={(w, h) => {
          const box = { x: w * 0.06, y: h * 0.16, w: w * 0.88, h: h * 0.56 };
          const word = fit(
            textDots("404", box, Math.max(6, w / 105), '1000 200px "Roboto Flex", Arial'),
            COUNT,
          );
          const start = word.map((v, i) => (i % 3 === 1 ? h + 40 : v));
          return [start, word];
        }}
        onReady={() => gsap.to(shape.current, { current: 1, duration: 2, ease: "power1.inOut" })}
      />
      <div className="absolute inset-x-[var(--gutter)] bottom-[var(--gutter)] flex flex-wrap items-end justify-between gap-6">
        <h1 className="type-big max-w-[16ch] bg-paper">This sheet is missing from the pile.</h1>
        <Link to="/" className="btn">
          Back to the first page
        </Link>
      </div>
    </main>
  );
}
