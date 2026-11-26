import { useId } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import type { Shot as ShotItem } from "@/data/projectShots";

export type PosterTheme = "ink" | "lime" | "paper";

export interface ProjectItem {
  id: string;
  n: string;
  total: number;
  name: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  facts: { label: string; value: string }[];
  tags: string[];
  device: "mobile" | "browser";
  shots: ShotItem[];
  address: string;
  link: string;
  demo?: string;
  award?: string;
  theme: PosterTheme;
}

const THEMES = {
  ink: {
    bg: "#121210",
    fg: "#f6f1e9",
    muted: "rgba(246,241,233,0.6)",
    line: "rgba(246,241,233,0.12)",
    accent: "#b5f23d",
    onAccent: "#121210",
    glow: "rgba(181,242,61,0.16)",
  },
  lime: {
    bg: "#b5f23d",
    fg: "#121210",
    muted: "rgba(18,18,16,0.68)",
    line: "rgba(18,18,16,0.16)",
    accent: "#121210",
    onAccent: "#b5f23d",
    glow: "rgba(255,255,255,0.4)",
  },
  paper: {
    bg: "#f3efe6",
    fg: "#121210",
    muted: "rgba(18,18,16,0.58)",
    line: "rgba(18,18,16,0.11)",
    accent: "#b5f23d",
    onAccent: "#121210",
    glow: "rgba(181,242,61,0.45)",
  },
};

type Theme = (typeof THEMES)[PosterTheme];

export function ProjectPoster({ p, eager }: { p: ProjectItem; eager?: boolean }) {
  const t = THEMES[p.theme];

  return (
    <article
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[2rem]"
      style={{ background: t.bg, color: t.fg, boxShadow: `inset 0 0 0 1px ${t.line}, 0 40px 80px -40px rgba(18,18,16,0.35)` }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[40rem] w-[40rem] rounded-full blur-[120px]"
        style={{ background: t.glow }}
      />

      <header
        className="relative z-10 flex items-center justify-between gap-3 px-5 py-4 md:px-8"
        style={{ borderBottom: `1px solid ${t.line}` }}
      >
        <div className="flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em]">
          <span className="rounded-full px-2.5 py-1 font-semibold" style={{ background: t.accent, color: t.onAccent }}>
            {p.n} / {String(p.total).padStart(2, "0")}
          </span>
          <span style={{ color: t.muted }}>{p.category}</span>
          <span className="hidden md:inline" style={{ color: t.muted }}>
            · {p.year}
          </span>
        </div>
        {p.award && (
          <span
            className="hidden items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] md:inline-flex"
            style={{ border: `1px solid ${t.line}` }}
          >
            <Trophy className="h-3 w-3" /> {p.award}
          </span>
        )}
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col md:flex-row">
        <div className="relative flex shrink-0 flex-col justify-center px-5 py-5 md:w-[42%] md:px-10 md:py-8">
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-8 left-3 hidden select-none font-display leading-none md:block"
            style={{ fontSize: "clamp(10rem,18vw,17rem)", color: "transparent", WebkitTextStroke: `1px ${t.line}` }}
          >
            {p.n}
          </span>

          <h3 className="relative font-display text-[clamp(2rem,4.2vw,4rem)] leading-[0.95] tracking-tight">{p.name}</h3>
          <p className="relative mt-2 font-display text-[clamp(1.05rem,1.6vw,1.5rem)] italic" style={{ color: t.muted }}>
            {p.tagline}
          </p>
          <p className="relative mt-5 hidden max-w-md text-sm leading-relaxed md:block" style={{ color: t.muted }}>
            {p.description}
          </p>

          <dl className="relative mt-6 hidden grid-cols-3 md:grid" style={{ borderTop: `1px solid ${t.line}` }}>
            {p.facts.map((f, i) => (
              <div
                key={f.label}
                className="py-3 pr-3"
                style={i ? { borderLeft: `1px solid ${t.line}`, paddingLeft: "0.75rem" } : undefined}
              >
                <dt className="font-mono text-[0.55rem] uppercase tracking-[0.18em]" style={{ color: t.muted }}>
                  {f.label}
                </dt>
                <dd className="mt-1 text-sm font-medium leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative mt-4 hidden flex-wrap gap-1.5 md:flex">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-wider"
                style={{ border: `1px solid ${t.line}`, color: t.muted }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="relative mt-5 flex flex-wrap items-center gap-2 md:mt-7">
            <a
              href={p.link}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              style={{ background: t.accent, color: t.onAccent }}
            >
              View case study <ArrowRight className="h-4 w-4" />
            </a>
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                style={{ border: `1px solid ${t.line}` }}
              >
                Live <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div
          className="relative min-h-0 flex-1"
          style={{ backgroundImage: `radial-gradient(${t.line} 1px, transparent 1px)`, backgroundSize: "22px 22px" }}
        >
          {p.device === "mobile" ? (
            <PhoneFan shots={p.shots} eager={eager} />
          ) : (
            <BrowserStack shots={p.shots} address={p.address} eager={eager} />
          )}
          <SpinBadge href={p.link} t={t} />
        </div>
      </div>
    </article>
  );
}

function Shot({ src, eager, className }: { src: string; eager?: boolean; className: string }) {
  return (
    <img src={src} alt="" loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} className={className} />
  );
}

export function BrowserStack({ shots, address, eager }: { shots: ShotItem[]; address: string; eager?: boolean }) {
  const browsers = shots.filter((s) => s.device === "browser");
  const phone = shots.find((s) => s.device === "mobile");
  const [main, second] = browsers;
  const browserImg = "block aspect-[16/10] w-full object-cover object-top";
  const phoneImg = "block h-full w-full object-cover object-top";

  return (
    <>
      {main && (
        <BrowserFrame
          address={address}
          className="absolute right-[-6%] top-[8%] w-[92%] transition-transform duration-700 ease-out group-hover:-translate-y-2"
        >
          <Shot src={main.src} eager={eager} className={browserImg} />
        </BrowserFrame>
      )}
      {second && (
        <BrowserFrame
          address={address}
          className="absolute bottom-[6%] left-[5%] hidden w-[52%] -rotate-3 transition-transform duration-700 ease-out group-hover:-rotate-1 group-hover:-translate-y-1 md:block"
        >
          <Shot src={second.src} eager={eager} className={browserImg} />
        </BrowserFrame>
      )}
      {phone && (
        <PhoneFrame
          className="absolute bottom-[5%] right-[7%] hidden rotate-6 transition-transform duration-700 ease-out group-hover:rotate-3 md:block"
          style={{ height: "52%" }}
        >
          <Shot src={phone.src} eager={eager} className={phoneImg} />
        </PhoneFrame>
      )}
    </>
  );
}

export function PhoneFan({ shots, eager }: { shots: ShotItem[]; eager?: boolean }) {
  const [center, left, right] = shots;
  const phoneImg = "block h-full w-full object-cover object-top";

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {left && (
        <PhoneFrame
          className="relative -mr-[5%] translate-y-[5%] -rotate-[8deg] transition-transform duration-700 ease-out group-hover:-rotate-[12deg]"
          style={{ height: "70%" }}
        >
          <Shot src={left.src} eager={eager} className={phoneImg} />
        </PhoneFrame>
      )}
      {center && (
        <PhoneFrame
          className="relative z-10 transition-transform duration-700 ease-out group-hover:-translate-y-2"
          style={{ height: "86%" }}
        >
          <Shot src={center.src} eager={eager} className={phoneImg} />
        </PhoneFrame>
      )}
      {right && (
        <PhoneFrame
          className="relative -ml-[5%] translate-y-[5%] rotate-[8deg] transition-transform duration-700 ease-out group-hover:rotate-[12deg]"
          style={{ height: "70%" }}
        >
          <Shot src={right.src} eager={eager} className={phoneImg} />
        </PhoneFrame>
      )}
    </div>
  );
}

function SpinBadge({ href, t }: { href: string; t: Theme }) {
  const pathId = useId();

  return (
    <a
      href={href}
      aria-label="View case study"
      className="absolute left-0 top-[8%] z-20 hidden h-24 w-24 -translate-x-1/2 transition-transform duration-300 hover:scale-110 md:block"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={pathId} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <circle cx="50" cy="50" r="50" fill={t.accent} />
        <text fontSize="9.5" letterSpacing="1.8" fill={t.onAccent} fontFamily="JetBrains Mono, monospace" fontWeight="600">
          <textPath href={`#${pathId}`}>VIEW CASE STUDY · AKRAM4DEV · </textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 grid place-items-center">
        <ArrowUpRight className="h-6 w-6" style={{ color: t.onAccent }} />
      </span>
    </a>
  );
}
