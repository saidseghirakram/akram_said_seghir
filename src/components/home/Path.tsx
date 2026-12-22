import { Link } from "@tanstack/react-router";
import type { PointerEvent } from "react";
import { TIMELINE } from "@/data/site";

/** Ink enters and leaves each row through the edge the pointer crossed. */
const edge = (e: PointerEvent<HTMLElement>, on: boolean) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const top = e.clientY - r.top < r.height / 2;
  const ink = e.currentTarget.querySelector<HTMLElement>("[data-ink]")!;
  const shut = top ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
  ink.animate(
    { clipPath: on ? [shut, "inset(0 0 0 0)"] : ["inset(0 0 0 0)", shut] },
    { duration: 420, easing: "cubic-bezier(0.16,1,0.3,1)", fill: "forwards" },
  );
};

function Row({ t }: { t: (typeof TIMELINE)[number] }) {
  return (
    <div className="grid items-baseline gap-x-10 gap-y-2 px-[var(--gutter)] py-7 md:grid-cols-[12rem_1.2fr_1fr]">
      <span>{t.date}</span>
      <div>
        <h3 className="text-[clamp(1.7rem,3.4vw,3.2rem)] leading-none tracking-tight [font-variation-settings:'wdth'_65,'wght'_800]">
          {t.role}
        </h3>
        <p className="mt-2">{t.place}</p>
      </div>
      <p className="max-w-[52ch]">{t.body}</p>
    </div>
  );
}

export function Path() {
  return (
    <section className="pb-28 pt-28 md:pb-40 md:pt-40">
      <div className="flex flex-wrap items-end justify-between gap-8 px-[var(--gutter)] pb-12">
        <h2 className="type-giant max-w-[10ch]">Where I learned it.</h2>
        <Link to="/about" hash="experience" className="link type-mid">
          See it on a timeline
        </Link>
      </div>
      <ol className="border-t-[1.5px] border-ink">
        {TIMELINE.slice(0, 4).map((t) => (
          <li
            key={t.role}
            className="relative border-b-[1.5px] border-ink"
            onPointerEnter={(e) => edge(e, true)}
            onPointerLeave={(e) => edge(e, false)}
          >
            <Row t={t} />
            <div
              data-ink
              aria-hidden
              className="inv pointer-events-none absolute inset-0"
              style={{ clipPath: "inset(0 0 100% 0)" }}
            >
              <Row t={t} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
