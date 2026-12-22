import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { PROJECTS, type Project } from "@/data/projects";
import { shotsFor, splitTitle } from "@/data/projectShots";
import { clamp, gsap, lerp, pad, ScrollTrigger, scrollToY, useGSAP } from "@/lib/motion";
import { inkFrom } from "@/components/Btn";

// Strongest proof first: the app with real users leads.
const WORK = [...PROJECTS].sort((a, b) => Number(b.id === "fennec") - Number(a.id === "fennec"));
const N = WORK.length;
const STEP = 360 / N;

function Sheet({ p, i }: { p: Project; i: number }) {
  const { name } = splitTitle(p);
  const { device, shots } = shotsFor(p);
  return (
    <div
      className={`no-back absolute inset-0 flex flex-col border-[1.5px] border-ink ${i % 2 ? "inv" : "bg-paper"}`}
    >
      <div className="flex items-start justify-between p-[5%] pb-0">
        <span className="text-[clamp(2.6rem,7.5vh,5rem)] leading-[0.8] [font-variation-settings:'wdth'_40,'wght'_900]">
          {pad(i + 1)}
        </span>
        <span className="type-label max-w-[12ch] text-right">{p.category}</span>
      </div>
      <div className="relative mx-[5%] my-[5%] min-h-0 flex-1 overflow-hidden border-[1.5px] border-ink">
        {device === "mobile" ? (
          <div className="dots absolute inset-0 flex items-start justify-center gap-[4%] pt-[8%]">
            {shots.slice(0, 2).map((s, k) => (
              <img
                key={s.src}
                src={s.src}
                alt=""
                draggable={false}
                className={`w-[43%] border-[1.5px] border-black ${k ? "mt-[14%]" : ""}`}
              />
            ))}
          </div>
        ) : (
          <div className="dots absolute inset-0 flex flex-col justify-center gap-[3%]">
            {shots.slice(0, 2).map((s) => (
              <img
                key={s.src}
                src={s.src}
                alt=""
                draggable={false}
                className="aspect-[16/10] w-full border-y-[1.5px] border-black object-cover object-top"
              />
            ))}
          </div>
        )}
      </div>
      <span className="truncate p-[5%] pt-0 text-[clamp(1.1rem,3vh,1.75rem)] leading-none [font-variation-settings:'wdth'_70,'wght'_800]">
        {name}
      </span>
    </div>
  );
}

function RingView() {
  const wrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const angle = useRef(0);
  const [at, setAt] = useState(0);
  const navigate = useNavigate();
  const moved = useRef(false);

  useGSAP(
    () => {
      let goal = 0;
      let tilt = 0;
      let last = -1;
      let on = false;
      st.current = ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          goal = s.progress * STEP * (N - 1);
        },
        onRefresh: (s) => {
          goal = s.progress * STEP * (N - 1);
        },
      });
      const near = ScrollTrigger.create({
        trigger: wrap.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => {
          on = s.isActive;
        },
      });
      on = near.isActive;
      const tick = () => {
        if (!on || !ring.current) return;
        const prev = angle.current;
        angle.current = lerp(prev, goal, 0.13);
        tilt = lerp(tilt, clamp((angle.current - prev) * 1.6, -9, 9), 0.1);
        ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(-7deg) rotateZ(${tilt.toFixed(2)}deg) rotateY(${(-angle.current).toFixed(3)}deg)`;
        const i = clamp(Math.round(angle.current / STEP), 0, N - 1);
        if (i !== last) {
          last = i;
          setAt(i);
        }
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: wrap },
  );

  const spinTo = (i: number) => {
    const s = st.current;
    if (s) scrollToY(s.start + ((s.end - s.start) * i) / (N - 1));
  };

  // Dragging the ring drives the page scroll, so there is only ever one position.
  const drag = useRef<{ x: number; y: number } | null>(null);
  const down = (e: React.PointerEvent) => {
    if (e.button) return;
    drag.current = { x: e.clientX, y: window.scrollY };
    moved.current = false;
  };
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current;
      const s = st.current;
      if (!d || !s) return;
      const dx = d.x - e.clientX;
      if (Math.abs(dx) > 6) moved.current = true;
      if (!moved.current) return;
      const perSheet = (s.end - s.start) / (N - 1);
      scrollToY(clamp(d.y + (dx / 260) * perSheet, s.start, s.end), true);
    };
    const up = () => {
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
  }, []);

  const p = WORK[at];
  const { name, tagline } = splitTitle(p);

  return (
    <div ref={wrap} style={{ height: `${100 + N * 42}vh` }}>
      <div
        className="sticky top-0 h-svh touch-pan-y select-none overflow-hidden"
        onPointerDown={down}
        style={
          {
            "--h": "min(60svh, 112vw)",
            "--w": "calc(var(--h) / 1.414)",
            "--r": `calc(var(--w) * ${(0.57 / Math.tan(Math.PI / N)).toFixed(3)})`,
            perspective: "1500px",
            perspectiveOrigin: "50% 40%",
          } as React.CSSProperties
        }
      >
        <div className="d3 absolute left-1/2 top-[44%] h-0 w-0">
          <div
            ref={ring}
            className="d3 h-0 w-0"
            style={{ transform: "translateZ(calc(var(--r) * -1)) rotateX(-7deg)" }}
          >
            {WORK.map((w, i) => (
              <Link
                key={w.id}
                to="/projects/$id"
                params={{ id: w.id }}
                draggable={false}
                data-tag={i === at ? "Open, or drag" : "Bring forward"}
                aria-label={`${splitTitle(w).name}: open case study`}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) spinTo(i);
                }}
                onClick={(e) => {
                  e.preventDefault();
                  if (moved.current) return;
                  if (i !== at && e.detail) return spinTo(i);
                  void navigate({
                    to: "/projects/$id",
                    params: { id: w.id },
                    viewTransition: { types: ["page"] },
                  });
                }}
                className="d3 absolute block h-[var(--h)] w-[var(--w)] outline-offset-8"
                style={{
                  left: "calc(var(--w) / -2)",
                  top: "calc(var(--h) / -2)",
                  transform: `rotateY(${i * STEP}deg) translateZ(var(--r))`,
                }}
              >
                <Sheet p={w} i={i} />
                <span
                  aria-hidden
                  className="no-back absolute inset-0 border-[1.5px] border-ink bg-paper [transform:rotateY(180deg)]"
                >
                  <span className={`${i % 2 ? "dots-dense" : "dots"} absolute inset-0`} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-6 flex items-end justify-between gap-6 md:bottom-8">
          <div key={p.id} className="overflow-hidden" aria-live="polite">
            <div className="animate-in slide-in-from-bottom-full duration-500 ease-out-expo">
              <h3 className="type-big bg-paper pr-3">{name}</h3>
              <p className="w-fit bg-paper pr-3 pt-1">{tagline}</p>
            </div>
          </div>
          <p className="shrink-0 bg-paper pl-3 text-right">
            {pad(at + 1)} of {N}
            <br />
            {p.meta?.year}
          </p>
        </div>
      </div>
    </div>
  );
}

function ListView() {
  const peek = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  return (
    <div
      className="relative px-[var(--gutter)] pb-28 pt-10"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse")
          gsap.to(peek.current, {
            x: e.clientX,
            y: e.clientY,
            rotate: clamp(e.movementX * 0.8, -14, 14),
            duration: 0.6,
            ease: "power3",
          });
      }}
      onPointerLeave={() => setOn(null)}
    >
      <ol className="border-t-[1.5px] border-ink">
        {WORK.map((p, i) => {
          const { name, tagline } = splitTitle(p);
          return (
            <li key={p.id} className="border-b-[1.5px] border-ink">
              <Link
                to="/projects/$id"
                params={{ id: p.id }}
                viewTransition={{ types: ["page"] }}
                onPointerEnter={(e) => {
                  inkFrom(e);
                  if (e.pointerType === "mouse") setOn(i);
                }}
                className="group grid items-baseline gap-x-8 gap-y-1 py-4 md:grid-cols-[3rem_1fr_auto]"
              >
                <span className="hidden md:block">{pad(i + 1)}</span>
                <span className="swell text-[clamp(2.1rem,6vw,5.2rem)] leading-[0.95] tracking-tight">
                  {name}
                </span>
                <span className="md:text-right">
                  {tagline}
                  <br />
                  {p.meta?.year}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <div ref={peek} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50">
        <div
          className="absolute aspect-[1/1.414] w-64 -translate-x-1/2 -translate-y-1/2 transition-[scale] duration-500 ease-out-expo"
          style={{ scale: on === null ? "0" : "1" }}
        >
          <Sheet p={WORK[on ?? 0]} i={on ?? 0} />
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const [view, setView] = useState<"ring" | "list">("ring");
  const root = useRef<HTMLElement>(null);
  const swap = (v: "ring" | "list") => {
    if (v === view) return;
    setView(v);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      scrollToY(root.current!, true);
    });
  };
  return (
    <section ref={root} id="work" className="relative">
      <div className="px-[var(--gutter)] pb-6 pt-24">
        <h2 className="type-giant max-w-[12ch]">{N} projects, one sheet each.</h2>
        <div role="group" aria-label="Choose how to view projects" className="mt-8 flex">
          {(["ring", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onPointerEnter={inkFrom}
              onClick={() => swap(v)}
              className={`btn -mr-[1.5px] ${view === v ? "" : "btn-line"}`}
            >
              {v === "ring" ? "Spin them" : "List them"}
            </button>
          ))}
        </div>
      </div>
      {view === "ring" ? <RingView /> : <ListView />}
    </section>
  );
}
