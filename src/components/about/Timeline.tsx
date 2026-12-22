import { useRef, useState } from "react";
import { TIMELINE } from "@/data/site";
import { reducedMotion, gsap, useGSAP } from "@/lib/motion";

const A = 2020;
const B = 2027;
const NOW = 2026.97;
const YEARS = Array.from({ length: B - A }, (_, i) => A + i);
const pct = (y: number) => ((y - A) / (B - A)) * 100;

/** Bars are drawn to scale, so overlaps are real overlaps. */
export function Timeline() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from("[data-bar]", {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 1.3,
        ease: "expo.inOut",
        stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" className="px-[var(--gutter)] py-28 md:py-40">
      <h2 className="type-giant max-w-[11ch]">Six years, drawn to scale.</h2>
      <div className="relative mt-14">
        <div aria-hidden className="relative h-9">
          {YEARS.map((y) => (
            <span key={y} className="absolute top-0 pl-2" style={{ left: `${pct(y)}%` }}>
              <span className="md:hidden">{String(y).slice(2)}</span>
              <span className="hidden md:inline">{y}</span>
            </span>
          ))}
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-0">
          {YEARS.map((y) => (
            <span
              key={y}
              className="absolute inset-y-0 w-px bg-ink"
              style={{ left: `${pct(y)}%` }}
            />
          ))}
        </div>
        <ol className="relative border-y-[1.5px] border-ink">
          {TIMELINE.map((t, i) => {
            const on = open === i;
            const end = t.to ?? NOW;
            return (
              <li key={t.role} className="border-b-[1.5px] border-ink last:border-b-0">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`t${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="group relative block h-16 w-full text-left md:h-24"
                >
                  <span className="sr-only">
                    {t.role}, {t.place}, {t.date}
                  </span>
                  <span
                    data-bar
                    aria-hidden
                    className="absolute inset-y-2.5 block border-[1.5px] border-ink bg-paper"
                    style={{ left: `${pct(t.from)}%`, width: `${pct(end) - pct(t.from)}%` }}
                  >
                    <span
                      className={`absolute inset-0 transition-[clip-path] duration-500 ease-sheet group-hover:[clip-path:inset(0)] ${t.to ? "bg-ink" : "dots-dense"}`}
                      style={{ clipPath: on ? "inset(0)" : "inset(0 calc(100% - 14px) 0 0)" }}
                    />
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-0 top-1/2 max-w-full -translate-y-1/2 truncate bg-paper py-1 pr-3 text-[clamp(1.15rem,2.6vw,2.4rem)] leading-none tracking-tight [font-variation-settings:'wdth'_70,'wght'_800]"
                  >
                    {t.role}
                  </span>
                </button>
                <div
                  id={`t${i}`}
                  inert={!on}
                  className="inv grid transition-[grid-template-rows] duration-500 ease-sheet"
                  style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-3 p-6 md:grid-cols-[1fr_1.6fr] md:p-8">
                      <p className="type-mid">
                        {t.place}
                        <br />
                        {t.date}
                      </p>
                      <p className="max-w-[60ch] text-lg">{t.body}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
