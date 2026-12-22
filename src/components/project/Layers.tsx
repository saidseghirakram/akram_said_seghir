import { useRef, useState } from "react";
import type { ProjectArchitecture } from "@/data/projects";
import { clamp, pad, reducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";

/** The architecture as a stack of sheets that comes apart as you scroll. */
export function Layers({ items }: { items: ProjectArchitecture[] }) {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useGSAP(
    () => {
      const stack = root.current!.querySelector<HTMLElement>("[data-stack]")!;
      const set = (p: number) => stack.style.setProperty("--open", p.toFixed(3));
      if (reducedMotion()) return set(1);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 75%",
        end: "top 5%",
        onUpdate: (s) => set(clamp(s.progress)),
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="inv overflow-hidden px-[var(--gutter)] py-28 md:py-36">
      <h2 className="type-giant max-w-[12ch]">Take it apart.</h2>
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <div
          data-stack
          aria-hidden
          className="relative mx-auto h-[min(80vw,38rem)] w-full max-w-[38rem]"
          style={{ perspective: "2200px", "--open": 0 } as React.CSSProperties}
        >
          <div className="d3 absolute left-1/2 top-[58%] h-0 w-0 [transform:rotateX(60deg)_rotateZ(-42deg)]">
            {items.map((l, i) => {
              const mid = (items.length - 1) / 2;
              return (
                <button
                  key={l.label}
                  type="button"
                  tabIndex={-1}
                  onPointerEnter={() => setAt(i)}
                  onClick={() => setAt(i)}
                  className={`absolute -left-[min(26vw,11.5rem)] -top-[min(26vw,11.5rem)] size-[min(52vw,23rem)] border-[1.5px] border-ink transition-transform duration-500 ease-out-expo ${at === i ? "bg-ink text-paper" : "bg-paper text-ink"}`}
                  style={{
                    transform: `translateZ(calc(var(--open) * ${((mid - i) * 340) / items.length}px)) translate(${at === i ? "14%, -14%" : "0, 0"})`,
                  }}
                >
                  <span className={`absolute inset-3 ${at === i ? "" : "dots"}`} />
                  <span
                    className={`absolute bottom-0 left-0 px-4 py-2 text-6xl leading-none [font-variation-settings:'wdth'_40,'wght'_900] ${at === i ? "bg-ink" : "bg-paper"}`}
                  >
                    {pad(i + 1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <ol className="border-t-[1.5px] border-ink">
          {items.map((l, i) => (
            <li key={l.label} className="border-b-[1.5px] border-ink">
              <button
                type="button"
                aria-expanded={at === i}
                onClick={() => setAt(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
                className="flex w-full gap-6 py-5 text-left"
              >
                <span className="pt-1">{pad(i + 1)}</span>
                <span className="block">
                  <span className="type-mid block">{l.label}</span>
                  <span
                    className="grid transition-[grid-template-rows] duration-500 ease-sheet"
                    style={{ gridTemplateRows: at === i ? "1fr" : "0fr" }}
                  >
                    <span className="overflow-hidden">
                      <span className="block max-w-[52ch] pt-3">{l.detail}</span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
