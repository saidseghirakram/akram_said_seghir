import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useId } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Grain } from "@/components/Grain";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { SkillsCloud } from "@/components/SkillsCloud";
import { PageFooter } from "@/components/PageFooter";
import { CREAM, INK, LIME, PAPER, OutlinedCount, Pill, SectionHead, dots, pad } from "@/components/Brand";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Akram Said Seghir" },
      {
        name: "description",
        content:
          "Software Engineer from Algeria. Builder of web, mobile and AI products. Founder of Techverse.",
      },
    ],
  }),
});

const FACTS = [
  { label: "Based in", value: "Médéa, Algeria" },
  { label: "Freelancing since", value: "2021" },
  { label: "Founded", value: "Techverse · 2023" },
  { label: "Building", value: "Web · Mobile · AI" },
];

const BIO = [
  {
    label: "Who I am",
    text: "I'm a Software Engineer from Médéa, Algeria. I specialise in building web and mobile products — from idea to deployed reality. I work with React, React Native, TypeScript, Node.js and Python, and I love the gap where engineering meets product thinking.",
  },
  {
    label: "What I do",
    text: "I build full-stack applications, mobile apps and AI-powered tools. My clients get working software, not wireframes. I care deeply about performance, detail and the experience of using something that actually works.",
  },
  {
    label: "My process",
    text: "It usually starts with a lot of questions. I try to understand the real problem before writing a single line. Then I move fast — prototype, test, ship, iterate. I prefer working in tight loops with clear feedback over long planning phases.",
  },
  {
    label: "When I'm not coding",
    text: "You'll find me organising events for Techverse, creating content in Arabic for developers across MENA, planning something ambitious, or reading about startups and technology.",
  },
];

const BIO_TONES = ["paper", "ink", "lime", "paper"] as const;

const TIMELINE = [
  {
    date: "2023 · Present",
    role: "Founder & Lead Organiser",
    place: "Techverse",
    body: "Built a developer community in Algeria from scratch. Organise workshops, mentor junior engineers and run events that connect tech talent across the region.",
  },
  {
    date: "2021 · Present",
    role: "Freelance Software Engineer",
    place: "Remote",
    body: "Shipped full-stack web and mobile products for clients across MENA and Europe. Focused on React, React Native, Node.js and AI integrations — always aiming for real business impact.",
  },
  {
    date: "Oct 2025 · Nov 2026",
    role: "Frontend Lead",
    place: "Fennec Booking",
    body: "Led the frontend of a travel super-app for 13 months, from first commit to 15K+ downloads on iOS and Android. Built 8+ product lines (flights, hotels, e-visa, wallet, AI assistant) with multilingual RTL support.",
  },
  {
    date: "2023 · Jul 2025",
    role: "Master in Software Engineering · Ranked 1st",
    place: "University Yahia Fares, Médéa",
    body: "Graduated major of promotion (1st in class). Diploma recognised under an international agreement. Final-year project: an AI-powered psychology platform for mental health professionals.",
  },
  {
    date: "2020 · Jun 2023",
    role: "Bachelor in System Information",
    place: "University Yahia Fares, Médéa",
    body: "Foundation in algorithms, data structures and software systems. Graduated with distinction and immediately moved into freelance and community work.",
  },
];

function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#fafafa]">
      <Grain />
      <Nav />
      <main>
        <HeroSection />
        <BioSection />
        <ExperienceSection />
        <ToolkitSection />
      </main>
      <PageFooter />
    </div>
  );
}

function SpinningBadge() {
  const pathId = useId();
  return (
    <div className="absolute -bottom-8 -left-8 z-20 h-28 w-28 md:h-32 md:w-32">
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={pathId} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <circle cx="50" cy="50" r="50" fill={LIME} />
        <text fontSize="8.6" letterSpacing="1.4" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="600">
          <textPath href={`#${pathId}`}>SOFTWARE ENGINEER · AKRAM4DEV · </textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 grid place-items-center font-display text-3xl" style={{ color: INK }}>
        A4
      </span>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="px-3 pt-24 md:px-6 md:pt-28">
      <div
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem]"
        style={{ background: INK, color: CREAM }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full blur-[140px]"
          style={{ background: "rgba(181,242,61,0.14)" }}
        />

        <div
          className="relative z-10 grid gap-14 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-12 lg:gap-10"
          style={dots("rgba(246,241,233,0.05)")}
        >
          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal>
              <h1 className="font-display text-[clamp(3rem,7.5vw,7rem)] leading-[0.92] tracking-tight">
                I'm Akram.
                <br />
                I build things
                <br />
                that <em className="italic" style={{ color: LIME }}>matter.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
                A Software Engineer from Médéa, Algeria, building web, mobile and AI products — from idea to
                deployed reality.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a
                  href="mailto:akramsaidseghir26@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ background: LIME, color: INK }}
                >
                  Let's work together <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/#work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium transition-colors hover:border-white/50"
                >
                  See my work <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="group relative w-[min(78vw,360px)]">
                <div
                  aria-hidden
                  className="absolute inset-0 rotate-6 rounded-[1.75rem] transition-transform duration-700 ease-out group-hover:rotate-3"
                  style={{ background: LIME }}
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 transition-transform duration-700 ease-out group-hover:-rotate-1">
                  <img
                    src="/myphoto.jpg"
                    alt="Akram Said Seghir"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "50% 20%" }}
                  />
                </div>
                <SpinningBadge />
              </div>
            </Reveal>
          </div>
        </div>

        <dl
          className="relative z-10 grid grid-cols-2 md:grid-cols-4"
          style={{ borderTop: "1px solid rgba(246,241,233,0.1)" }}
        >
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className="px-5 py-6 md:px-10"
              style={i ? { borderLeft: "1px solid rgba(246,241,233,0.1)" } : undefined}
            >
              <dt className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-white/45">{f.label}</dt>
              <dd className="mt-1.5 font-display text-lg leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function BioSection() {
  return (
    <section className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead title="The person behind" em="the code." />
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {BIO.map((b, i) => {
            const tone = BIO_TONES[i];
            const bg = tone === "ink" ? INK : tone === "lime" ? LIME : PAPER;
            const fg = tone === "ink" ? CREAM : INK;
            return (
              <Reveal key={b.label} delay={(i % 2) * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-[1.75rem] p-8 md:p-10" style={{ background: bg, color: fg }}>
                  <Pill dark={tone !== "ink"}>
                    {pad(i + 1)} · {b.label}
                  </Pill>
                  <p className="mt-8 font-display text-[clamp(1.15rem,1.7vw,1.45rem)] leading-snug">{b.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          title="A working"
          em="timeline."
          aside={<OutlinedCount value={pad(TIMELINE.length)} color="rgba(18,18,16,0.25)" />}
        />

        <ol className="relative mt-14">
          <span
            aria-hidden
            className="absolute bottom-4 left-[7px] top-4 w-px md:left-[224px]"
            style={{ background: `linear-gradient(${LIME}, rgba(181,242,61,0.15))` }}
          />
          {TIMELINE.map((t, i) => {
            const current = t.date.includes("Present");
            return (
              <li key={t.role}>
                <Reveal delay={i * 0.05} className="relative grid gap-4 pb-6 pl-8 md:grid-cols-[200px_1fr] md:gap-12 md:pl-0">
                  <span
                    aria-hidden
                    className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-[3px] border-[#fafafa] md:left-[216px]"
                    style={{ background: current ? LIME : "#d9d5cc" }}
                  />
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:pt-6">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-widest"
                      style={current ? { background: LIME, color: INK } : { border: "1px solid rgba(18,18,16,0.15)", color: "rgba(18,18,16,0.7)" }}
                    >
                      {t.date}
                    </span>
                    <span className="font-mono text-[0.6rem] text-black/40">
                      {pad(i + 1)} / {pad(TIMELINE.length)}
                    </span>
                  </div>
                  <div
                    className="group rounded-[1.5rem] p-6 transition-colors duration-300 hover:bg-[#b5f23d] md:p-8"
                    style={{ background: PAPER }}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-[clamp(1.3rem,2.5vw,1.9rem)] leading-tight">{t.role}</h3>
                      {current && <Pill dark>Now</Pill>}
                    </div>
                    <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-widest text-black/50">{t.place}</p>
                    <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-black/65">{t.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function ToolkitSection() {
  return (
    <section id="toolkit" className="px-3 pb-20 md:px-6 md:pb-28">
      <div
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] px-5 py-14 md:px-12 md:py-20"
        style={{ background: INK, ...dots("rgba(246,241,233,0.06)") }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full blur-[120px]"
          style={{ background: "rgba(181,242,61,0.14)" }}
        />
        <div className="relative">
          <SectionHead title="An ecosystem of tools I" em="build with." onDark />
          <div className="mt-12">
            <SkillsCloud />
          </div>
        </div>
      </div>
    </section>
  );
}
