import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ArrowUp, Download, MapPin } from "lucide-react";
import { Grain } from "@/components/Grain";
import { Cursor } from "@/components/Cursor";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { WorkStackDeck } from "@/components/WorkStackDeck";
import { GravityHero } from "@/components/GravityHero";
import { PageFooter } from "@/components/PageFooter";
import { ProcessMap } from "@/components/ProcessMap";
import { PROJECTS } from "@/data/projects";
import { CV_URL } from "@/data/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Akram Said Seghir · Full-Stack Software Engineer" },
      {
        name: "description",
        content: "Akram Said Seghir, Full-Stack Software Engineer (React, Next.js, React Native, Node.js). Former Frontend Lead of a travel app with 15K+ downloads. Master's in Software Engineering, ranked 1st. Open to remote and relocation.",
      },
      { property: "og:title", content: "Akram Said Seghir · Full-Stack Software Engineer" },
      { property: "og:description", content: "React, Next.js, React Native and Node.js. Case studies of web and mobile products I've built. Open to remote and relocation." },
    ],
  }),
});

const PROOF = [
  { n: <CountUp to={15} suffix="K+" />, l: "Downloads on iOS & Android for the travel app I led" },
  { n: <CountUp to={13} />, l: "Months as Frontend Lead, from first commit to launch" },
  { n: <CountUp to={1000} suffix="+" />, l: "Attendees booked their DevFest seat on my platform" },
  { n: <>#1</>, l: "Ranked first in my Master's in Software Engineering" },
];

const EXPERIENCE = [
  {
    date: "Oct 2025 – Nov 2026",
    role: "Frontend Lead",
    place: "Fennec Booking",
    body: "13 months leading the frontend of a travel app, from first commit to 15K+ downloads on iOS and Android.",
  },
  {
    date: "Jul 2025",
    role: "Master's in Software Engineering · Ranked 1st",
    place: "Yahia Fares University",
    body: "Major of promotion. Diploma recognised under an international agreement.",
  },
  {
    date: "2023 – Present",
    role: "Founder & Lead Organiser",
    place: "Techverse",
    body: "A developer community in Algeria: workshops, mentoring and events.",
  },
  {
    date: "2022 – Present",
    role: "Freelance Software Engineer",
    place: "Remote",
    body: "Full-stack web and mobile products for clients and startups.",
  },
];

function Home() {
  return (
    <div id="top" className="relative min-h-screen">
      <Grain />
      <Cursor />
      <Nav />

      {/* HERO */}
      <section className="relative h-screen overflow-hidden select-none">
        <GravityHero />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-8 pt-24 text-center">
          <div className="hero-rise mb-6 flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-2.5">
              <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[color:var(--border)] shadow-sm">
                <img src="/myphoto.jpg" alt="Akram Said Seghir, Full-Stack Software Engineer" className="h-full w-full object-cover" style={{ objectPosition: "50% 20%" }} />
              </div>
              <span className="font-mono text-sm text-[color:var(--warmgray)]">
                Hi, I'm <strong className="font-semibold text-[color:var(--ink)]">Akram</strong>
                <span className="mx-1.5 opacity-40">·</span>
                <span className="text-[color:var(--ink)]">Full-Stack Software Engineer</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-[color:var(--warmgray)]">
              <MapPin className="h-3 w-3" />
              Based in Algeria · Remote or relocation
            </span>
          </div>

          <h1
            className="hero-rise display-h text-[clamp(2.8rem,7vw,6rem)] leading-[1.0]"
            style={{ animationDelay: "0.1s" }}
          >
            I build products<br />
            that <em className="italic text-[color:var(--warmgray)]">scale</em><br />
            from idea to reality.
          </h1>

          <div
            className="hero-rise mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "0.2s" }}
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="btn-primary btn-primary-hover"
            >
              Let's Work Together <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#work"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.4 }}
              className="btn-outline btn-outline-hover"
            >
              View My Work <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </div>

          <a
            href={CV_URL}
            download
            className="hero-rise mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--warmgray)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:text-[color:var(--ink)] hover:decoration-[color:var(--ink)]"
            style={{ animationDelay: "0.3s" }}
          >
            <Download className="h-3.5 w-3.5" /> Download CV (PDF)
          </a>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[color:var(--warmgray)] opacity-40">
            <span className="font-mono text-[0.6rem] uppercase tracking-widest">Scroll</span>
            <ArrowUp className="h-3.5 w-3.5 rotate-180 animate-bounce" />
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="scroll-mt-4">
        {/* Section header: same width and gutter as the project deck so the edges line up */}
        <div className="px-3 pb-2 pt-20 md:px-6">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 className="display-h text-[clamp(2rem,4vw,3.5rem)]">
                Things I've shipped<br />
                <em className="italic text-[color:var(--warmgray)]">that actually work.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="font-mono text-[0.7rem] uppercase tracking-widest text-[color:var(--warmgray)]">
                {PROJECTS.length} projects · web, mobile & AI
              </span>
            </Reveal>
          </div>
        </div>
        <WorkStackDeck />
      </section>

      {/* PROOF */}
      <section className="px-3 py-16 md:px-6">
        <Reveal>
          <div
            className="mx-auto grid max-w-[1400px] gap-10 rounded-[2rem] px-8 py-12 sm:grid-cols-2 md:px-12 md:py-16 lg:grid-cols-4 lg:gap-0"
            style={{ background: "#121210" }}
          >
            {PROOF.map((s, i) => (
              <div
                key={i}
                className={i ? "lg:border-l lg:pl-10" : "lg:pr-10"}
                style={i ? { borderColor: "rgba(181,242,61,0.2)" } : undefined}
              >
                <div className="font-display text-5xl md:text-6xl" style={{ color: "var(--lime-electric)" }}>{s.n}</div>
                <div className="mt-3 max-w-[15rem] text-sm text-white/60">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE SNAPSHOT */}
      <section className="px-3 pb-8 pt-4 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 className="display-h text-[clamp(2rem,4vw,3.5rem)]">
                Where I've<br />
                <em className="italic text-[color:var(--warmgray)]">been building.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/about"
                hash="experience"
                className="btn-outline btn-outline-hover text-sm"
              >
                Full timeline <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <ol className="mt-10 border-t border-[color:var(--border)]">
            {EXPERIENCE.map((e, i) => (
              <li key={e.role} className="border-b border-[color:var(--border)]">
                <Reveal delay={i * 0.05} className="grid gap-2 py-7 md:grid-cols-[220px_1fr_1.2fr] md:items-baseline md:gap-10">
                  <span className="font-mono text-[0.7rem] uppercase tracking-widest text-[color:var(--warmgray)]">
                    {e.date}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(1.2rem,2vw,1.6rem)] leading-tight text-[color:var(--ink)]">
                      {e.role}
                    </h3>
                    <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-[color:var(--warmgray)]">
                      {e.place}
                    </p>
                  </div>
                  <p className="text-[0.95rem] leading-relaxed text-[color:var(--warmgray)]">{e.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* HOW I BUILD */}
      <section>
        <ProcessMap />
      </section>

      <PageFooter />
    </div>
  );
}
