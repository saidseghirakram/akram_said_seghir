import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import { Marker, Pill, INK, LIME, CREAM, dots, pad } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";
import { getProjectById } from "@/data/projects";

type Stage = {
  title: string;
  body: string;
  note: string;
  projectId: string;
  proof: string;
  device: "browser" | "mobile";
};

const STAGES: Stage[] = [
  {
    title: "Idea",
    body: "Spot a real problem and sketch the answer fast, before anyone writes a line of code.",
    note: "// rough & unfiltered",
    projectId: "dashboard-management",
    proof: "10 modules · one design system",
    device: "browser",
  },
  {
    title: "Experiment",
    body: "Prototype the riskiest part first. Keep what works, drop what doesn't.",
    note: "// test → learn → repeat",
    projectId: "paintiro",
    proof: "Real-time 3D in the browser",
    device: "browser",
  },
  {
    title: "MVP",
    body: "Ship the smallest version that's genuinely useful, and put it in real hands.",
    note: "// ship, then polish",
    projectId: "bouraq",
    proof: "React Native · Expo · 41 screens",
    device: "mobile",
  },
  {
    title: "Product",
    body: "Scale it into something people rely on every day: systems, team, longevity.",
    note: "// solidified",
    projectId: "fennec",
    proof: "15K+ downloads · iOS & Android",
    device: "mobile",
  },
];

// How "solid" each stage looks: from a grey sketch to the finished, full-colour product.
const SOLIDITY = [
  { filter: "grayscale(1) contrast(0.85) brightness(1.05) blur(1.5px)", sketch: 1, grid: 0 },
  { filter: "grayscale(0.65) contrast(0.95) blur(0.4px)", sketch: 0, grid: 1 },
  { filter: "grayscale(0.2)", sketch: 0, grid: 0.35 },
  { filter: "none", sketch: 0, grid: 0 },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProcessMap() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STAGES.length - 1, Math.max(0, Math.floor(v * STAGES.length))));
  });

  const jumpTo = (i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / STAGES.length), behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop: pinned, scroll-driven */}
      <div ref={wrapRef} className="relative hidden h-[260vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center px-6 pb-6 pt-24">
          <div className="mx-auto w-full max-w-[1400px]">
            <Header active={active} />

            <div className="mt-12 grid grid-cols-12 items-center gap-14">
              {/* Stage list with progress rail */}
              <ol className="relative col-span-5 pl-10">
                <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-px bg-black/10" />
                <motion.span
                  aria-hidden
                  className="absolute bottom-3 left-[11px] top-3 w-px origin-top"
                  style={{ scaleY: rail, background: LIME, boxShadow: `0 0 12px ${LIME}` }}
                />
                {STAGES.map((s, i) => {
                  const on = i === active;
                  const done = i < active;
                  return (
                    <li key={s.title} className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-10 top-[1.15rem] grid h-[23px] w-[23px] place-items-center rounded-full border transition-colors duration-500"
                        style={{
                          background: on || done ? LIME : "#fafafa",
                          borderColor: on || done ? LIME : "rgba(18,18,16,0.18)",
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: on ? INK : "transparent" }} />
                      </span>
                      <button onClick={() => jumpTo(i)} className="block w-full py-3 text-left">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-black/40">{pad(i + 1)}</span>
                          <span
                            className="font-display leading-none transition-all duration-500"
                            style={{
                              fontSize: on ? "clamp(2.4rem,3.6vw,3.4rem)" : "clamp(1.4rem,1.9vw,1.8rem)",
                              color: on ? INK : "rgba(18,18,16,0.35)",
                            }}
                          >
                            {s.title}
                          </span>
                        </div>
                      </button>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-md pb-5 pl-9 text-[1.02rem] leading-relaxed text-[color:var(--warmgray)]">{s.body}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>

              {/* Stage card */}
              <div className="col-span-7">
                <StageCard index={active} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet: a clean stacked sequence */}
      <div className="px-4 py-20 md:px-6 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <Header />
          <ol className="mt-10 space-y-12">
            {STAGES.map((s, i) => (
              <li key={s.title}>
                <Reveal>
                  <div className="flex items-baseline gap-3">
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[0.65rem] font-semibold"
                      style={{ background: LIME, color: INK }}
                    >
                      {pad(i + 1)}
                    </span>
                    <h4 className="font-display text-3xl">{s.title}</h4>
                  </div>
                  <p className="mt-3 text-[color:var(--warmgray)]">{s.body}</p>
                  <div className="mt-5">
                    <StageCard index={i} compact />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

function Header({ active }: { active?: number }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Pill>How I build</Pill>
        <h3 className="display-h mt-5 text-[clamp(2rem,4.6vw,3.8rem)]">
          The idea <Marker>solidifies</Marker> as it moves.
        </h3>
      </div>
      {active !== undefined && (
        <div className="flex items-center gap-3 pb-2 font-mono text-xs text-[color:var(--warmgray)]">
          <div className="flex gap-1">
            {STAGES.map((_, i) => (
              <span
                key={i}
                className="h-1.5 rounded-full transition-all duration-500"
                style={{ width: i === active ? 28 : 10, background: i <= active ? INK : "rgba(18,18,16,0.15)" }}
              />
            ))}
          </div>
          {pad(active + 1)} / {pad(STAGES.length)}
        </div>
      )}
    </div>
  );
}

function StageCard({ index, compact = false }: { index: number; compact?: boolean }) {
  const s = STAGES[index];
  const p = getProjectById(s.projectId);
  const look = SOLIDITY[index];
  const name = p?.title.split(":")[0].trim() ?? s.projectId;

  return (
    <div
      className="relative overflow-hidden rounded-[2rem]"
      style={{ background: INK, ...dots("rgba(246,241,233,0.07)"), height: compact ? 380 : "min(64vh, 580px)" }}
    >
      {/* glow grows as the idea solidifies */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        animate={{ opacity: 0.08 + index * 0.08 }}
        transition={{ duration: 0.8 }}
        style={{ background: LIME }}
      />

      {/* top meta */}
      <div className="absolute left-6 right-6 top-5 z-20 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-widest text-white/45">
        <span>
          Stage {pad(index + 1)} · {s.title}
        </span>
        <span className="normal-case tracking-normal" style={{ color: LIME }}>
          {s.note}
        </span>
      </div>

      {/* media */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.97 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="absolute inset-0 flex items-center justify-center px-8 pb-24 pt-14"
        >
          <div className="relative h-full" style={s.device === "browser" ? { width: "100%", maxWidth: 620 } : undefined}>
            {s.device === "browser" ? (
              <div className="flex h-full items-center">
                <BrowserFrame address={p?.live ? new URL(p.live).hostname : `${s.projectId}.app`} className="w-full">
                  <img src={p?.coverImage} alt={name} className="block aspect-[16/10] w-full object-cover object-top" style={{ filter: look.filter }} />
                </BrowserFrame>
              </div>
            ) : (
              <PhoneFrame style={{ height: "100%" }}>
                <img src={p?.coverImage} alt={name} className="block h-full w-full object-cover object-top" style={{ filter: look.filter }} />
              </PhoneFrame>
            )}
            {/* sketch outline: the rough idea */}
            {look.sketch > 0 && (
              <svg aria-hidden className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" preserveAspectRatio="none" viewBox="0 0 100 100">
                <rect x="1" y="1" width="98" height="98" rx="3" fill="none" stroke={LIME} strokeWidth="0.5" strokeDasharray="2 2.5" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.6 }} />
              </svg>
            )}
            {/* wireframe grid: the experiment */}
            {look.grid > 0 && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-xl"
                style={{
                  opacity: look.grid,
                  backgroundImage: `linear-gradient(${LIME}33 1px, transparent 1px), linear-gradient(90deg, ${LIME}33 1px, transparent 1px)`,
                  backgroundSize: "28px 28px",
                }}
              />
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* bottom: real project as proof */}
      <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-4 rounded-2xl bg-white/[0.06] p-3 pl-5 backdrop-blur-md ring-1 ring-white/10">
        <div className="min-w-0">
          <div className="font-mono text-[0.58rem] uppercase tracking-widest text-white/40">Real example</div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="mt-0.5 flex min-w-0 flex-wrap items-baseline gap-x-3"
            >
              <span className="font-display text-xl" style={{ color: CREAM }}>{name}</span>
              <span className={`text-xs ${compact ? "" : "truncate"}`} style={{ color: LIME }}>{s.proof}</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <Link
          to="/projects/$id"
          params={{ id: s.projectId }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-transform duration-300 hover:scale-[1.04]"
          style={{ background: LIME, color: INK }}
        >
          View <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
