import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PhoneFrame } from "@/components/DeviceFrames";
import { Pill, INK, LIME, CREAM, dots, pad } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";
import { getProjectById } from "@/data/projects";

/* ──────────────────────────────────────────────────────────────────────────
   "From napkin to App Store": one phone, pinned, that physically turns from
   a pencil sketch into a wireframe, an MVP, and finally a shipped product as
   the visitor scrolls. A build log grows beside it.
   ────────────────────────────────────────────────────────────────────────── */

type Stage = {
  title: string;
  word: string;
  body: string;
  log: [string, string];
  projectId: string;
  proof: string;
};

const STAGES: Stage[] = [
  {
    title: "Idea",
    word: "IDEA",
    body: "Spot a real problem and sketch the answer on paper, before anyone writes a line of code.",
    log: ['$ echo "the problem" > notes.md', "# sketch first, code later"],
    projectId: "dashboard-management",
    proof: "AdminX · 10 modules, one design system",
  },
  {
    title: "Experiment",
    word: "TEST",
    body: "Prototype the riskiest part first. Keep what works, drop what doesn't, fast.",
    log: ["$ git checkout -b spike/riskiest-part", "✓ kept what worked, dropped the rest"],
    projectId: "paintiro",
    proof: "Paintiro · real-time 3D in the browser",
  },
  {
    title: "MVP",
    word: "MVP",
    body: "Ship the smallest version that's genuinely useful, and put it in real hands.",
    log: ["$ eas build --platform all", "✓ v0.1 in real hands"],
    projectId: "bouraq",
    proof: "Bouraq · React Native, 41 screens",
  },
  {
    title: "Product",
    word: "LIVE",
    body: "Scale it into something people rely on every day: solid systems, a team, longevity.",
    log: ["$ git tag v1.0 && ship", "✓ 15K+ downloads · iOS & Android"],
    projectId: "fennec",
    proof: "Fennec Booking · 15K+ downloads",
  },
];

const N = STAGES.length;
const EASE = [0.22, 1, 0.36, 1] as const;
const MVP_SHOT = "/projectsPhoto/bouraq/10-home.jpg";
const LIVE_SHOT = "/projectsPhoto/fennecbooking/homepage.png";

/** Opacity keyframes so layer i holds fully visible across its own quarter of the scroll. */
function layerFrames(i: number): { input: number[]; output: number[] } {
  const start = i / N;
  const end = (i + 1) / N;
  const f = 0.05;
  if (i === 0) return { input: [0, end - f, end + f], output: [1, 1, 0] };
  if (i === N - 1) return { input: [start - f, start + f, 1], output: [0, 1, 1] };
  return { input: [start - f, start + f, end - f, end + f], output: [0, 1, 1, 0] };
}

function useLayer(progress: MotionValue<number>, i: number) {
  const { input, output } = layerFrames(i);
  return useTransform(progress, input, output);
}

export function ProcessMap() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });

  const jumpTo = (i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / N), behavior: "smooth" });
  };

  return (
    <>
      {/* ── Desktop: pinned, scroll-driven ── */}
      <div ref={wrapRef} className="relative hidden h-[340vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center px-6 pb-6 pt-24">
          <div
            className="relative mx-auto flex h-full w-full max-w-[1400px] flex-col overflow-hidden rounded-[2rem] px-12 pb-10 pt-10"
            style={{ background: INK, ...dots("rgba(246,241,233,0.06)") }}
          >
            {/* glow that warms up as the idea becomes real */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute right-[18%] top-1/2 h-[70%] w-[45%] -translate-y-1/2 rounded-full blur-[110px]"
              style={{ background: LIME, opacity: useTransform(progress, [0, 1], [0.04, 0.22]) }}
            />

            {/* header + track */}
            <div className="relative z-10 flex items-end justify-between gap-10">
              <div>
                <Pill>How I build</Pill>
                <h3 className="display-h mt-4 text-[clamp(2rem,3.6vw,3.3rem)]" style={{ color: CREAM }}>
                  From napkin sketch <em className="italic" style={{ color: LIME }}>to the App Store.</em>
                </h3>
              </div>
              <Track active={active} progress={progress} onJump={jumpTo} />
            </div>

            <div className="relative z-10 mt-6 grid min-h-0 flex-1 grid-cols-12 items-center gap-10">
              {/* left: stage copy + build log */}
              <div className="col-span-5 flex flex-col gap-8">
                <div className="relative min-h-[13rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className="font-display text-[5.5rem] leading-none"
                          style={{ color: "transparent", WebkitTextStroke: `1px ${LIME}` }}
                        >
                          {pad(active + 1)}
                        </span>
                        <span className="font-display text-[clamp(2.2rem,3.4vw,3.2rem)] leading-none" style={{ color: CREAM }}>
                          {STAGES[active].title}
                        </span>
                      </div>
                      <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-white/60">{STAGES[active].body}</p>
                      <ProofLink stage={STAGES[active]} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <BuildLog upTo={active} />
              </div>

              {/* right: the morphing phone */}
              <div className="relative col-span-7 flex h-full min-h-0 items-center justify-center">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={STAGES[active].word}
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.06 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display leading-none"
                    style={{
                      fontSize: "clamp(8rem,17vw,16rem)",
                      color: "transparent",
                      WebkitTextStroke: "1.5px rgba(246,241,233,0.16)",
                    }}
                  >
                    {STAGES[active].word}
                  </motion.span>
                </AnimatePresence>
                <MorphPhone progress={progress} height="min(62vh, 560px)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile & tablet: one frozen frame per stage ── */}
      <div className="px-3 py-16 md:px-6 lg:hidden">
        <div
          className="mx-auto max-w-2xl overflow-hidden rounded-[2rem] px-6 py-12"
          style={{ background: INK, ...dots("rgba(246,241,233,0.06)") }}
        >
          <Pill>How I build</Pill>
          <h3 className="display-h mt-4 text-[clamp(2rem,8vw,3rem)]" style={{ color: CREAM }}>
            From napkin sketch <em className="italic" style={{ color: LIME }}>to the App Store.</em>
          </h3>
          <ol className="mt-12 space-y-16">
            {STAGES.map((s, i) => (
              <MobileStage key={s.title} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

/* ── progress track ─────────────────────────────────────────────────────── */

function Track({
  active,
  progress,
  onJump,
}: {
  active: number;
  progress: MotionValue<number>;
  onJump: (i: number) => void;
}) {
  return (
    <div className="relative w-[26rem] shrink-0 pb-2">
      <div className="absolute left-3 right-3 top-[11px] h-px bg-white/15" />
      <motion.div
        aria-hidden
        className="absolute left-3 right-3 top-[11px] h-px origin-left"
        style={{ scaleX: progress, background: LIME, boxShadow: `0 0 10px ${LIME}` }}
      />
      <ol className="relative flex justify-between">
        {STAGES.map((s, i) => {
          const reached = i <= active;
          return (
            <li key={s.title}>
              <button onClick={() => onJump(i)} className="group flex flex-col items-center gap-2">
                <span
                  className="grid h-[23px] w-[23px] place-items-center rounded-full border transition-all duration-500"
                  style={{
                    background: reached ? LIME : INK,
                    borderColor: reached ? LIME : "rgba(246,241,233,0.25)",
                    transform: i === active ? "scale(1.15)" : "scale(1)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: i === active ? INK : "transparent" }} />
                </span>
                <span
                  className="font-mono text-[0.6rem] uppercase tracking-widest transition-colors duration-300 group-hover:text-white"
                  style={{ color: i === active ? LIME : "rgba(246,241,233,0.4)" }}
                >
                  {s.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── build log ──────────────────────────────────────────────────────────── */

function BuildLog({ upTo }: { upTo: number }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[0.6rem] text-white/35">~/build.log</span>
      </div>
      <div className="space-y-1 px-4 py-3.5 font-mono text-[0.72rem] leading-relaxed">
        {STAGES.slice(0, upTo + 1).map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: i === upTo ? 1 : 0.4, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="text-white/75">{s.log[0]}</div>
            <div style={{ color: s.log[1].startsWith("✓") ? LIME : "rgba(246,241,233,0.4)" }}>{s.log[1]}</div>
          </motion.div>
        ))}
        <span className="inline-block h-3.5 w-2 animate-pulse align-middle" style={{ background: LIME }} />
      </div>
    </div>
  );
}

function ProofLink({ stage }: { stage: Stage }) {
  const p = getProjectById(stage.projectId);
  if (!p) return null;
  return (
    <Link
      to="/projects/$id"
      params={{ id: stage.projectId }}
      className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white/[0.06] py-1.5 pl-4 pr-1.5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]"
    >
      <span className="font-mono text-[0.58rem] uppercase tracking-widest text-white/40">Shipped like this</span>
      <span className="text-sm text-white/85">{stage.proof}</span>
      <span
        className="grid h-7 w-7 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45"
        style={{ background: LIME, color: INK }}
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

/* ── the morphing phone ─────────────────────────────────────────────────── */

function MorphPhone({
  progress,
  height,
  stickers = true,
}: {
  progress: MotionValue<number>;
  height: string;
  stickers?: boolean;
}) {
  const o0 = useLayer(progress, 0);
  const o1 = useLayer(progress, 1);
  const o2 = useLayer(progress, 2);
  const o3 = useLayer(progress, 3);
  // The sketch draws itself while the first stage scrolls by.
  const draw = useTransform(progress, [0, 0.14], [0.12, 1]);
  const tilt = useTransform(progress, [0, 0.5, 1], [-6, -2, 0]);

  return (
    <div className="relative" style={{ height }}>
      <motion.div className="h-full" style={{ rotate: tilt }}>
        <PhoneFrame style={{ height: "100%" }}>
          {/* 1 · sketch on paper */}
          <motion.div className="absolute inset-0" style={{ opacity: o0 }}>
            <SketchScreen draw={draw} />
          </motion.div>
          {/* 2 · wireframe */}
          <motion.div className="absolute inset-0" style={{ opacity: o1 }}>
            <WireframeScreen />
          </motion.div>
          {/* 3 · MVP */}
          <motion.div className="absolute inset-0" style={{ opacity: o2 }}>
            <img src={MVP_SHOT} alt="MVP build of a travel app" loading="lazy" className="h-full w-full object-cover object-top" style={{ filter: "grayscale(0.55) contrast(0.95)" }} />
            <span
              className="absolute left-[-12%] top-[38%] w-[124%] -rotate-12 py-1.5 text-center font-mono text-[0.6rem] font-bold uppercase tracking-[0.25em] shadow-lg"
              style={{ background: "#F7D654", color: "#3a2900" }}
            >
              Beta · v0.1 · Beta · v0.1
            </span>
          </motion.div>
          {/* 4 · shipped product */}
          <motion.div className="absolute inset-0" style={{ opacity: o3 }}>
            <img src={LIVE_SHOT} alt="Fennec Booking, live on iOS and Android" loading="lazy" className="h-full w-full object-cover object-top" />
          </motion.div>
        </PhoneFrame>
      </motion.div>

      {/* stickers that orbit the phone, one set per stage */}
      {stickers && (
        <>
      <Sticker style={{ opacity: o0 }} className="-left-28 top-[14%] -rotate-6 bg-[#F7D654] text-[#3a2900]">
        what if this took one tap?
      </Sticker>
      <Sticker style={{ opacity: o1 }} className="-right-28 top-[20%] rotate-3 font-mono text-[0.68rem]" dark>
        spike/riskiest-part
      </Sticker>
      <Sticker style={{ opacity: o2 }} className="-left-24 bottom-[22%] rotate-[-4deg] bg-[#FDA4AF] text-[#3d0010]">
        v0.1 · real users
      </Sticker>
      <Sticker style={{ opacity: o3 }} className="-right-32 top-[16%] rotate-[4deg]" lime>
        <span className="font-display text-2xl leading-none">15K+</span>
        <span className="block text-[0.62rem] font-semibold uppercase tracking-widest">downloads</span>
      </Sticker>
      <Sticker style={{ opacity: o3 }} className="-left-28 bottom-[18%] -rotate-3 bg-white text-[color:var(--ink)]">
        iOS & Android
      </Sticker>
        </>
      )}
    </div>
  );
}

function Sticker({
  children,
  className = "",
  style,
  dark = false,
  lime = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: { opacity: MotionValue<number> };
  dark?: boolean;
  lime?: boolean;
}) {
  return (
    <motion.div
      aria-hidden
      style={{
        ...style,
        ...(dark ? { background: "#1b1b19", color: LIME, border: "1px solid rgba(181,242,61,0.35)" } : {}),
        ...(lime ? { background: LIME, color: INK } : {}),
      }}
      className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-2xl px-4 py-2.5 text-sm font-medium shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Pencil sketch on ruled paper; every stroke is a wobbly hand-drawn path. */
function SketchScreen({ draw }: { draw: MotionValue<number> }) {
  const stroke = { stroke: "#2a2622", strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths = [
    "M14 30 Q90 26 166 31 L165 66 Q90 70 15 65 Z", // header
    "M22 86 Q90 82 158 87 Q162 97 157 107 Q90 111 23 106 Q18 96 22 86 Z", // search
    "M18 128 Q50 125 84 129 L83 196 Q50 199 19 195 Z", // card 1
    "M96 129 Q130 126 162 130 L161 196 Q128 199 97 195 Z", // card 2
    "M18 214 Q90 210 162 215 L161 262 Q90 266 19 261 Z", // banner
    "M18 282 Q50 279 84 283 L83 330 Q50 333 19 329 Z", // card 3
    "M96 283 Q130 280 162 284 L161 330 Q128 333 97 329 Z", // card 4
    "M14 352 Q90 349 166 353", // tab bar
    "M30 40 L60 40 M30 50 L48 50", // header scribble
    "M30 97 Q34 92 38 97 Q34 102 30 97 M46 97 L120 96", // search icon + text
    "M28 140 L70 176 M70 140 L28 176", // image placeholder X
    "M106 140 L152 176 M152 140 L106 176",
    "M30 370 l6 0 M84 370 l8 0 M140 370 l6 0", // tab icons
  ];
  return (
    <div
      className="h-full w-full"
      style={{
        background: "#f6f1e9",
        backgroundImage: "repeating-linear-gradient(transparent 0 17px, rgba(91,120,200,0.18) 17px 18px)",
      }}
    >
      <svg viewBox="0 0 180 390" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        {paths.map((d) => (
          <motion.path key={d} d={d} {...stroke} style={{ pathLength: draw }} />
        ))}
        {/* annotations in red pencil */}
        <motion.path d="M150 236 Q172 222 168 200" stroke="#d6453d" strokeWidth={1.3} fill="none" strokeLinecap="round" style={{ pathLength: draw }} />
        <text x="118" y="252" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="11" fill="#d6453d">
          big & bold?
        </text>
        <text x="24" y="122" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="10" fill="#2a2622" opacity="0.7">
          trips ↓
        </text>
      </svg>
    </div>
  );
}

/* Grey-box wireframe on a blueprint grid. */
function WireframeScreen() {
  const box = "rounded-md bg-[#dcd9d0]";
  const label = "font-mono text-[0.5rem] uppercase tracking-widest text-[#8a857a]";
  return (
    <div
      className="flex h-full w-full flex-col gap-2.5 bg-white px-3 pb-3 pt-8"
      style={{
        backgroundImage: `linear-gradient(${LIME}40 1px, transparent 1px), linear-gradient(90deg, ${LIME}40 1px, transparent 1px)`,
        backgroundSize: "16px 16px",
      }}
    >
      <div className={`${box} flex h-14 items-end p-2`}><span className={label}>header</span></div>
      <div className="flex h-8 items-center rounded-full border border-dashed border-[#a8a397] px-3"><span className={label}>search…</span></div>
      <div className="grid grid-cols-2 gap-2">
        <div className={`${box} h-24`} />
        <div className={`${box} h-24`} />
      </div>
      <div className={`${box} flex h-16 items-center justify-center`}><span className={label}>offer banner</span></div>
      <div className="grid grid-cols-2 gap-2">
        <div className={`${box} h-20`} />
        <div className={`${box} h-20`} />
      </div>
      <div className="mt-auto flex justify-around rounded-lg border border-[#cfcbc1] py-2">
        {[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-3 rounded-sm bg-[#cfcbc1]" />)}
      </div>
    </div>
  );
}

/* ── mobile ─────────────────────────────────────────────────────────────── */

function MobileStage({ index }: { index: number }) {
  const s = STAGES[index];
  // Freeze the phone in the middle of this stage's quarter.
  const frozen = useMotionValue(index === 0 ? 0.2 : (index + 0.5) / N);
  return (
    <li>
      <Reveal>
        <div className="flex items-baseline gap-3">
          <span className="font-display text-5xl leading-none" style={{ color: "transparent", WebkitTextStroke: `1px ${LIME}` }}>
            {pad(index + 1)}
          </span>
          <h4 className="font-display text-3xl" style={{ color: CREAM }}>{s.title}</h4>
        </div>
        <p className="mt-3 text-white/60">{s.body}</p>
        <div className="mt-4 rounded-xl bg-black/40 px-4 py-3 font-mono text-[0.7rem] ring-1 ring-white/10">
          <div className="text-white/75">{s.log[0]}</div>
          <div style={{ color: s.log[1].startsWith("✓") ? LIME : "rgba(246,241,233,0.4)" }}>{s.log[1]}</div>
        </div>
        <div className="mt-8 flex justify-center">
          <MorphPhone progress={frozen} height="420px" stickers={false} />
        </div>
        <div className="mt-6 flex justify-center">
          <ProofLink stage={s} />
        </div>
      </Reveal>
    </li>
  );
}
