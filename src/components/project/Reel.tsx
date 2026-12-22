import { useCallback, useEffect, useRef, useState } from "react";
import type { ShowcaseItem } from "@/data/projects";
import { clamp, gsap, lerp, pad, reducedMotion } from "@/lib/motion";

/** Every screen of a project as one reel: drag it, scrub it, use the arrow keys, tap to enlarge. */
export function Reel({ items, name }: { items: ShowcaseItem[]; name: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const last = items.length - 1;
  // A long reel opens a few frames in, so there is something to flip to on both sides.
  const first = items.length > 5 ? 2 : 0;
  const goal = useRef(first);
  const pos = useRef(first);
  const [at, setAt] = useState(first);
  const mostlyPhone = items.filter((s) => s.device === "mobile").length > items.length / 2;

  const go = useCallback(
    (i: number) => {
      goal.current = clamp(i, 0, last);
      setAt(Math.round(goal.current));
    },
    [last],
  );

  useEffect(() => {
    const el = stage.current!;
    let on = false;
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
    });
    io.observe(el);
    const snap = reducedMotion();
    let drawn = NaN;
    const tick = () => {
      if (!on) return;
      pos.current = snap ? goal.current : lerp(pos.current, goal.current, 0.14);
      if (Math.abs(pos.current - drawn) < 0.0004) return;
      drawn = pos.current;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const d = i - pos.current;
        const a = Math.abs(d);
        const near = clamp(a);
        const x = Math.sign(d) * (near * 0.72 + Math.max(0, a - 1) * 0.34) * 100;
        c.style.transform = `translate(-50%, -50%) translateX(${x.toFixed(2)}%) translateZ(${(-near * 220 - Math.max(0, a - 1) * 60).toFixed(1)}px) rotateY(${(-Math.sign(d) * near * 52).toFixed(2)}deg)`;
        c.style.zIndex = String(100 - Math.round(a * 10));
        c.style.visibility = a > 5 ? "hidden" : "visible";
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    stage.current!.querySelectorAll("video").forEach((v) => {
      if (Number(v.dataset.i) === at) void v.play().catch(() => {});
      else v.pause();
    });
  }, [at]);

  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const swallow = useRef(false);
  const down = (e: React.PointerEvent) => {
    if (e.button) return;
    drag.current = { x: e.clientX, from: goal.current, moved: false };
    swallow.current = false;
  };
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 6) d.moved = swallow.current = true;
      if (!d.moved) return;
      const card = cards.current[0]?.offsetWidth ?? 300;
      goal.current = clamp(d.from - dx / (card * 0.6), 0, last);
      setAt(Math.round(goal.current));
    };
    const up = () => {
      if (drag.current?.moved) go(Math.round(goal.current));
      drag.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [go, last]);

  const item = items[at];
  let chapter = "";
  const chapters = items.flatMap((s, i) => (s.chapter ? [{ name: s.chapter, i }] : []));
  chapters.forEach((c) => {
    if (c.i <= at) chapter = c.name;
  });

  return (
    <section
      className="overflow-hidden py-28 md:py-36"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "INPUT" || dialog.current?.open) return;
        if (e.key === "ArrowRight") go(at + 1);
        if (e.key === "ArrowLeft") go(at - 1);
      }}
    >
      <div className="grid items-end gap-8 px-[var(--gutter)] lg:grid-cols-[auto_1fr]">
        <h2 className="type-giant max-w-[11ch]">
          {items.length > 1 ? `Flip through ${items.length} screens.` : "One good look."}
        </h2>
        {chapters.length > 1 && (
          <div
            role="group"
            aria-label="Chapters"
            className="flex flex-wrap lg:max-w-2xl lg:justify-self-end"
          >
            {chapters.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-pressed={chapter === c.name}
                onClick={() => go(c.i)}
                className={`btn -mb-[1.5px] -mr-[1.5px] !min-h-11 !px-3.5 !text-sm ${chapter === c.name ? "" : "btn-line"}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        ref={stage}
        onPointerDown={down}
        className={`d3 relative mt-12 touch-pan-y select-none ${mostlyPhone ? "h-[min(76svh,46rem)]" : "h-[min(72svh,64vw,46rem)] max-md:h-[68vw]"}`}
        style={{ perspective: "1500px" }}
      >
        {items.map((s, i) => {
          const phone = s.device === "mobile";
          return (
            <button
              key={s.seed}
              ref={(el) => {
                cards.current[i] = el;
              }}
              type="button"
              tabIndex={i === at ? 0 : -1}
              data-tag={i === at ? "Enlarge" : "Bring forward"}
              aria-label={i === at ? `Enlarge: ${s.title}` : s.title}
              onClick={() => {
                if (swallow.current) return;
                if (i !== at) return go(i);
                dialog.current?.showModal();
              }}
              className={`absolute left-1/2 top-1/2 overflow-hidden border-[1.5px] border-ink bg-paper ${phone ? "aspect-[9/19] h-full" : mostlyPhone ? "aspect-[16/10] w-[min(78vw,60rem)]" : "aspect-[16/10] h-full max-w-[92vw]"}`}
              style={{ visibility: i > 5 ? "hidden" : undefined }}
            >
              {Math.abs(i - at) < 7 &&
                (s.video ? (
                  <video
                    data-i={i}
                    src={s.video}
                    muted
                    loop
                    playsInline
                    preload={Math.abs(i - at) < 2 ? "auto" : "metadata"}
                    className="pointer-events-none h-full w-full object-cover object-top"
                  />
                ) : (
                  <img
                    src={s.image}
                    alt=""
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover object-top"
                  />
                ))}
            </button>
          );
        })}
      </div>

      <div
        className="mx-auto mt-10 grid max-w-5xl gap-x-12 gap-y-4 px-[var(--gutter)] md:min-h-36 md:grid-cols-[1fr_1.3fr]"
        aria-live="polite"
      >
        <h3
          key={at}
          className="type-mid animate-in slide-in-from-bottom-4 duration-500 ease-out-expo"
        >
          {item.title}
        </h3>
        <p className="max-w-[60ch]">{item.body}</p>
      </div>
      {items.length > 1 && (
        <div className="mx-auto mt-6 flex max-w-5xl items-center gap-5 px-[var(--gutter)]">
          <span className="w-8 tabular-nums">{pad(at + 1)}</span>
          <input
            type="range"
            min={0}
            max={last}
            step={1}
            value={at}
            onChange={(e) => go(Number(e.target.value))}
            aria-label={`${name} screens`}
            aria-valuetext={item.title}
            className="scrub"
          />
          <span className="w-8 text-right tabular-nums">{pad(items.length)}</span>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label={item.title}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="inv m-auto max-h-[94svh] w-fit max-w-[94vw] overflow-auto overscroll-contain border-[1.5px] border-ink p-0 backdrop:bg-[var(--ink)]"
      >
        <form
          method="dialog"
          className="sticky top-0 z-10 flex items-center justify-between gap-8 bg-paper px-4"
        >
          <span>{item.title}</span>
          <button className="link my-3">Close</button>
        </form>
        {item.video ? (
          <video src={item.video} controls muted playsInline className="max-h-[82svh]" />
        ) : (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className={`${item.device === "mobile" ? "max-h-[82svh] w-auto" : "w-[90vw]"}`}
          />
        )}
      </dialog>
    </section>
  );
}
