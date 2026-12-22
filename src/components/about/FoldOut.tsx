import { useRef, type ReactNode } from "react";
import { clamp, reducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";

const BIO = [
  {
    title: "Who I am",
    text: "A software engineer from Médéa, Algeria. I work with React, React Native, TypeScript, Node.js and Python, and I love the gap where engineering meets product thinking.",
  },
  {
    title: "What I make",
    text: "Full-stack applications, mobile apps and AI-powered tools. My clients get working software, not wireframes. I care about speed, detail and how the thing feels to use.",
  },
  {
    title: "How I work",
    text: "It starts with a lot of questions, so I understand the real problem before writing a line. Then I move fast: prototype, test, ship, repeat. Tight loops over long plans.",
  },
  {
    title: "After hours",
    text: "I organise events for Techverse, make content in Arabic for developers across MENA, or read about startups and plan something ambitious.",
  },
];

/** Panels are nested, so each one hangs from the crease of the panel above it. */
function Panel({ i }: { i: number }): ReactNode {
  const b = BIO[i];
  if (!b) return null;
  return (
    <div data-panel className="d3 relative origin-top will-change-transform">
      <article
        className={`no-back grid h-[min(23svh,15rem)] items-center gap-x-10 border-x-[1.5px] border-t-[1.5px] border-ink px-[6%] max-md:h-auto max-md:py-7 md:grid-cols-[1fr_1.6fr] ${i % 2 ? "inv" : "bg-paper"} ${i === BIO.length - 1 ? "border-b-[1.5px]" : ""}`}
      >
        <h3 className="type-big !text-[clamp(2rem,4.4vw,4rem)]">{b.title}</h3>
        <p className="max-w-[56ch] text-[clamp(1rem,1.25vw,1.2rem)] max-md:mt-3">{b.text}</p>
      </article>
      <div
        aria-hidden
        className="no-back absolute inset-x-0 top-0 h-[min(23svh,15rem)] border-[1.5px] border-ink bg-paper [transform:rotateX(180deg)] max-md:hidden"
      >
        <span className="dots absolute inset-0" />
      </div>
      <Panel i={i + 1} />
    </div>
  );
}

export function FoldOut() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const panels = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-panel]"));
      const set = (p: number) =>
        panels.forEach((el, i) => {
          if (!i) {
            el.style.transform = `rotateX(${(1 - clamp(p * 3)) * -38}deg)`;
            return;
          }
          const k = clamp(p * 3.6 - (i - 1) * 0.85);
          const e = k * k * (3 - 2 * k);
          el.style.transform = `rotateX(${((1 - e) * (i % 2 ? 176 : -176)).toFixed(2)}deg)`;
        });
      set(0);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 40%",
        end: "bottom bottom",
        onUpdate: (s) => set(s.progress * 1.12),
      });
    },
    { scope: root },
  );
  return (
    <section
      ref={root}
      aria-label="About Akram"
      className="relative h-[330vh] motion-reduce:h-auto"
    >
      <div
        className="sticky top-0 flex min-h-svh items-start justify-center overflow-hidden px-[var(--gutter)] pt-20 motion-reduce:static"
        style={{ perspective: "1700px", perspectiveOrigin: "50% 30%" }}
      >
        <div className="d3 w-full max-w-[74rem]">
          <Panel i={0} />
        </div>
      </div>
    </section>
  );
}
