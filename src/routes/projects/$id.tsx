import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useScroll } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Plane,
  Building2,
  Package,
  Car,
  Stamp,
  Smartphone,
  Wallet,
  Bot,
  Film,
  Globe,
  Layers,
  Database,
  Shield,
  MessageCircle,
  Languages,
  Trophy,
  GraduationCap,
  Compass,
  Ticket,
  Receipt,
  Route as RouteIcon,
  Bell,
} from "lucide-react";
import { Grain } from "@/components/Grain";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { MockScreen } from "@/components/MockScreen";
import { PageFooter } from "@/components/PageFooter";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import { BrowserStack, PhoneFan } from "@/components/ProjectPoster";
import { getProjectById, PROJECTS, type Project, type ShowcaseItem } from "@/data/projects";
import { addressFor, shotsFor, splitTitle } from "@/data/projectShots";
import { CREAM, INK, LIME, PAPER, OutlinedCount, Pill, SectionHead, dots, pad } from "@/components/Brand";

export const Route = createFileRoute("/projects/$id")({
  head: ({ params }) => {
    const project = getProjectById(params.id);
    return {
      meta: [
        { title: `${project?.title ?? "Project"} — Akram4Dev` },
        { name: "description", content: project?.solution ?? "A case study by Akram Said Seghir." },
        { property: "og:title", content: `${project?.title ?? "Project"} — Case Study` },
        { property: "og:description", content: project?.solution ?? "" },
      ],
    };
  },
  component: ProjectDetail,
});

const FEATURE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  plane: Plane, building: Building2, package: Package, car: Car,
  stamp: Stamp, smartphone: Smartphone, wallet: Wallet, bot: Bot, film: Film,
  compass: Compass, ticket: Ticket, receipt: Receipt, route: RouteIcon, languages: Languages, bell: Bell,
};

const ARCH_ICONS: React.FC<{ className?: string }>[] = [
  Layers, Shield, Database, Globe, MessageCircle, Languages,
];

const validProjects = PROJECTS.filter(Boolean) as Project[];

function ProjectDetail() {
  const { id } = Route.useParams();
  const project = getProjectById(id);
  if (!project) throw notFound();

  const currentIndex = validProjects.findIndex((p) => p.id === id);
  const nextProject = validProjects[(currentIndex + 1) % validProjects.length];

  return (
    <div id="top" className="relative min-h-screen bg-[#fafafa]">
      <Grain />
      <ScrollProgress />
      <Nav />

      <main>
        <HeroSection project={project} />
        {project.stats && project.stats.length > 0 && <StatsBand project={project} />}
        <StorySection project={project} />
        {project.showcase && project.showcase.length > 0 && <ShowcaseSection project={project} />}
        {project.features && project.features.length > 0 && <FeaturesSection project={project} />}
        {project.architecture && project.architecture.length > 0 && <ArchitectureSection project={project} />}
        {project.capabilities && project.capabilities.length > 0 && <CapabilitiesSection project={project} />}
        {nextProject && nextProject.id !== project.id && (
          <NextProjectSection next={nextProject} />
        )}
      </main>

      <PageFooter />
    </div>
  );
}

/* ── Shared bits ── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress, background: LIME }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
    />
  );
}

/* ── Hero ── */
function HeroSection({ project }: { project: Project }) {
  const { name, tagline } = splitTitle(project);
  const { device, shots } = shotsFor(project);
  const chips = project.highlights ?? project.stack;
  const facts = [
    { label: "Role", value: project.meta?.role },
    { label: "Year", value: project.meta?.year },
    { label: "Client", value: project.meta?.client },
    { label: "Platform", value: project.meta?.platform },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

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
        <span
          aria-hidden
          className="pointer-events-none absolute right-6 top-14 hidden select-none font-display leading-none md:block"
          style={{ fontSize: "clamp(10rem,20vw,19rem)", color: "transparent", WebkitTextStroke: "1px rgba(246,241,233,0.08)" }}
        >
          {project.n}
        </span>

        <header
          className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-10"
          style={{ borderBottom: "1px solid rgba(246,241,233,0.1)" }}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em]">
            <Link
              to="/"
              hash="work"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-white/70 transition-colors hover:border-[#b5f23d] hover:text-[#b5f23d]"
            >
              <ArrowLeft className="h-3 w-3" /> All work
            </Link>
            <span className="text-white/50">{project.category}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em]">
            {project.meta?.award && (
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1" style={{ border: `1px solid ${LIME}`, color: LIME }}>
                <Trophy className="h-3 w-3" /> {project.meta.award}
              </span>
            )}
            {project.meta?.degree && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-white/60">
                <GraduationCap className="h-3 w-3" /> {project.meta.degree}
              </span>
            )}
          </div>
        </header>

        <div className="relative z-10 grid gap-8 px-5 pt-10 md:px-10 md:pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-tight">{name}</h1>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-3 font-display text-[clamp(1.3rem,2.4vw,2.2rem)] italic text-white/55">{tagline}</p>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-white/65 md:text-lg">{project.impact}</p>
            </Reveal>
            {chips.length > 0 && (
              <Reveal delay={0.14}>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {chips.map((c) => (
                    <span key={c} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-white/70">
                      {c}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
            {(project.live || project.github) && (
              <Reveal delay={0.18}>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                      style={{ background: LIME, color: INK }}
                    >
                      Live demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium transition-colors hover:border-white/50"
                    >
                      <Github className="h-4 w-4" /> GitHub
                    </a>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        </div>

        {project.coverImage && (
          <div
            className="group relative z-10 mx-5 mt-10 h-[44vh] min-h-[280px] overflow-hidden rounded-t-[1.5rem] md:mx-10 md:mt-14 md:h-[64vh] md:max-h-[720px]"
            style={{ ...dots("rgba(246,241,233,0.08)"), background: "rgba(246,241,233,0.03)" }}
          >
            {device === "mobile" ? (
              <PhoneFan shots={shots} eager />
            ) : (
              <BrowserStack shots={shots} address={addressFor(project)} eager />
            )}
          </div>
        )}

        {facts.length > 0 && (
          <dl
            className="relative z-10 grid grid-cols-2 md:grid-cols-4"
            style={{ borderTop: "1px solid rgba(246,241,233,0.1)" }}
          >
            {facts.map((f, i) => (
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
        )}
      </div>
    </section>
  );
}

/* ── Stats ── */
function StatsBand({ project }: { project: Project }) {
  const stats = project.stats!;
  const cols = stats.length >= 4 ? "md:grid-cols-4" : stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <section className="px-3 pt-3 md:px-6">
      <div className={`mx-auto grid max-w-[1400px] grid-cols-2 overflow-hidden rounded-[2rem] ${cols}`} style={{ background: LIME, color: INK }}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="h-full px-6 py-10 md:px-10 md:py-14" style={i ? { borderLeft: "1px solid rgba(18,18,16,0.14)" } : undefined}>
              <div className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none">{s.value}</div>
              <div className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-black/60">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Story ── */
function StorySection({ project }: { project: Project }) {
  return (
    <section className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead title="From problem to" em="product." />
        <div className="mt-12 grid gap-3 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col rounded-[1.75rem] p-8 md:p-10" style={{ background: PAPER }}>
              <Pill dark>01 · The problem</Pill>
              <p className="mt-8 font-display text-[clamp(1.25rem,2vw,1.75rem)] leading-snug text-[color:var(--ink)]">
                {project.problem}
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <article
              className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-8 md:p-10"
              style={{ background: INK, color: CREAM }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full blur-[100px]"
                style={{ background: "rgba(181,242,61,0.18)" }}
              />
              <Pill>02 · The solution</Pill>
              <p className="relative mt-8 text-base leading-[1.8] text-white/75 md:text-lg">{project.solution}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Showcase ── */
function ShowcaseSection({ project }: { project: Project }) {
  const items = project.showcase ?? [];
  const chapters = items.filter((it) => it.chapter).length;
  const address = addressFor(project);

  return (
    <section id="showcase" className="px-3 pb-20 md:px-6 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          title="Every screen,"
          em="in context."
          aside={
            <div className="flex items-end gap-6 text-right">
              <div>
                <OutlinedCount value={pad(items.length)} color="rgba(18,18,16,0.25)" />
                <div className="font-mono text-[0.6rem] uppercase tracking-widest text-[color:var(--warmgray)]">Frames</div>
              </div>
              {chapters > 0 && (
                <div>
                  <OutlinedCount value={pad(chapters)} color="rgba(18,18,16,0.25)" />
                  <div className="font-mono text-[0.6rem] uppercase tracking-widest text-[color:var(--warmgray)]">Chapters</div>
                </div>
              )}
            </div>
          }
        />

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {items.map((item, i) => {
            return (
              <div key={`${item.seed}-${i}`}>
                {item.chapter && <ChapterDivider chapter={item.chapter} />}
                <ShowcaseSlide item={item} index={i} total={items.length} address={address} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChapterDivider({ chapter }: { chapter: string }) {
  return (
    <Reveal>
      <div className="mb-12 flex flex-wrap items-center gap-4 md:mb-16 md:gap-6">
        <h3 className="display-h text-[clamp(1.8rem,4vw,3rem)]">{chapter}</h3>
        <span className="hidden h-px flex-1 bg-black/10 md:block" />
      </div>
    </Reveal>
  );
}

function ScrollShot({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement | null>(null);
  const [tall, setTall] = useState(false);
  const measure = () => {
    const img = ref.current;
    if (img && img.naturalWidth) setTall(img.naturalHeight / img.naturalWidth > 0.75);
  };
  useEffect(() => {
    if (ref.current?.complete) measure();
  }, []);

  return (
    <div className={`group/shot relative overflow-hidden bg-[#0f0f0e] ${tall ? "aspect-[16/10]" : ""}`}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={measure}
        className={
          tall
            ? "block h-full w-full object-cover object-top transition-[object-position] duration-[7000ms] ease-in-out group-hover/shot:object-bottom"
            : "block h-auto w-full"
        }
      />
      {tall && (
        <span
          className="pointer-events-none absolute bottom-3 right-3 rounded-full px-2.5 py-1 font-mono text-[0.55rem] font-semibold uppercase tracking-widest transition-opacity duration-300 group-hover/shot:opacity-0"
          style={{ background: LIME, color: INK }}
        >
          Hover to scroll ↓
        </span>
      )}
    </div>
  );
}

function SlideMedia({ item, address }: { item: ShowcaseItem; address: string }) {
  const mobile = item.device !== "browser";

  let media: ReactNode;
  if (item.image) {
    media = mobile ? (
      <img src={item.image} alt={item.title} loading="lazy" className="block h-full w-full object-cover object-top" />
    ) : (
      <ScrollShot src={item.image} alt={item.title} />
    );
  } else if (item.video) {
    media = (
      <video
        src={item.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={mobile ? "block h-full w-full object-cover" : "block w-full"}
      />
    );
  } else {
    return (
      <MockScreen
        device={item.device ?? "mobile"}
        seed={item.seed}
        animated={item.animated}
        className={mobile ? "mx-auto w-[min(100%,280px)]" : "w-full"}
      />
    );
  }

  return (
    <div
      className="group relative overflow-hidden rounded-[1.75rem] px-4 py-8 md:px-10 md:py-12"
      style={{ background: mobile ? INK : PAPER, ...dots(mobile ? "rgba(246,241,233,0.07)" : "rgba(18,18,16,0.07)") }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{ background: mobile ? "rgba(181,242,61,0.16)" : "rgba(181,242,61,0.35)" }}
      />
      {mobile ? (
        <div className="relative flex justify-center">
          <PhoneFrame
            className="transition-transform duration-700 ease-out group-hover:-translate-y-1.5"
            style={{ height: "min(66vh, 600px)" }}
          >
            {media}
          </PhoneFrame>
        </div>
      ) : (
        <BrowserFrame address={address} className="relative">
          {media}
        </BrowserFrame>
      )}
    </div>
  );
}

function ShowcaseSlide({
  item,
  index,
  total,
  address,
}: {
  item: ShowcaseItem;
  index: number;
  total: number;
  address: string;
}) {
  const mediaLeft = index % 2 === 0;
  const frame = pad(index + 1);
  const kind = item.video ? "Recording" : item.device === "browser" ? "Browser" : "Mobile";

  const text = (
    <div className="flex flex-col justify-center">
      <div className="flex items-center gap-4">
        <OutlinedCount value={frame} color="rgba(18,18,16,0.22)" />
        {item.video && (
          <Pill>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#121210]" /> Recording
          </Pill>
        )}
      </div>
      <h3 className="display-h mt-4 text-[clamp(1.6rem,2.6vw,2.5rem)]">{item.title}</h3>
      <p className="mt-4 text-base leading-[1.75] text-[color:var(--warmgray)] md:text-lg">{item.body}</p>
      <div className="mt-6 flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-widest text-[color:var(--warmgray)]">
        <span className="h-px w-10" style={{ background: LIME }} />
        Frame {frame} / {pad(total)} · {kind}
      </div>
    </div>
  );

  return (
    <Reveal>
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-7 ${mediaLeft ? "" : "lg:order-2"}`}>
          <SlideMedia item={item} address={address} />
        </div>
        <div className={`lg:col-span-5 ${mediaLeft ? "" : "lg:order-1"}`}>{text}</div>
      </div>
    </Reveal>
  );
}

/* ── Features ── */
function FeaturesSection({ project }: { project: Project }) {
  const features = project.features!;
  const total = features.length;

  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          title="What users can"
          em="do."
          aside={<OutlinedCount value={pad(total)} color="rgba(18,18,16,0.25)" />}
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, i) => {
            const Icon = FEATURE_ICONS[feat.icon] ?? Globe;
            const tone = i === 4 ? "lime" : i === 0 || i === total - 1 ? "ink" : "paper";
            const bg = tone === "lime" ? LIME : tone === "ink" ? INK : PAPER;
            const fg = tone === "ink" ? CREAM : INK;
            const muted = tone === "ink" ? "rgba(246,241,233,0.62)" : "rgba(18,18,16,0.62)";
            return (
              <Reveal key={feat.title} delay={(i % 3) * 0.05} className="h-full">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="flex h-full flex-col rounded-[1.5rem] p-7"
                  style={{ background: bg, color: fg }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={tone === "lime" ? { background: INK, color: LIME } : { background: LIME, color: INK }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: muted }}>
                      {pad(i + 1)} / {pad(total)}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{feat.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: muted }}>{feat.description}</p>
                  {feat.tags && feat.tags.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {feat.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-wider"
                          style={{ border: `1px solid ${tone === "ink" ? "rgba(246,241,233,0.15)" : "rgba(18,18,16,0.15)"}`, color: muted }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Architecture ── */
function ArchitectureSection({ project }: { project: Project }) {
  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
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
          <SectionHead title="Under the" em="hood." onDark />
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {project.architecture!.map((item, i) => {
              const Icon = ARCH_ICONS[i % ARCH_ICONS.length];
              return (
                <Reveal key={item.label} delay={(i % 2) * 0.06}>
                  <div className="flex h-full gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#b5f23d]/50">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ background: LIME, color: INK }}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: LIME }}>{pad(i + 1)}</span>
                      <h3 className="mt-1 font-display text-xl text-[#f6f1e9]">{item.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/60">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Capabilities ── */
function CapabilitiesSection({ project }: { project: Project }) {
  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead title="Beyond the" em="core." />
        <div className="mt-10 border-t border-black/10">
          {project.capabilities!.map((cap, i) => (
            <Reveal key={cap} delay={(i % 4) * 0.04}>
              <div className="group flex items-center gap-5 border-b border-black/10 px-3 py-5 transition-colors duration-300 hover:bg-[#b5f23d] md:gap-8 md:px-6">
                <span className="rounded-full px-2 py-0.5 font-mono text-[0.62rem] font-semibold transition-colors" style={{ background: LIME, color: INK }}>
                  {pad(i + 1)}
                </span>
                <span className="font-display text-lg transition-transform duration-300 group-hover:translate-x-1 md:text-2xl">{cap}</span>
                <ArrowUpRight className="ml-auto h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Next project ── */
function NextProjectSection({ next }: { next: Project }) {
  const { name, tagline } = splitTitle(next);
  const { shots } = shotsFor(next);
  const cover = shots[0];

  return (
    <section className="px-3 pb-16 md:px-6 md:pb-24">
      <Reveal>
        <Link
          to="/projects/$id"
          params={{ id: next.id }}
          className="group relative mx-auto grid max-w-[1400px] overflow-hidden rounded-[2rem] md:grid-cols-12"
          style={{ background: LIME, color: INK }}
        >
          <div className="relative z-10 flex min-h-[20rem] flex-col justify-end p-8 md:col-span-6 md:min-h-[28rem] md:p-14">
            <div>
              <h2 className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.9] tracking-tight">{name}</h2>
              <p className="mt-3 font-display text-[clamp(1.1rem,2vw,1.6rem)] italic text-black/60">{tagline}</p>
              <span
                className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-500 group-hover:translate-x-2"
                style={{ background: INK, color: LIME }}
              >
                <ArrowRight className="h-6 w-6" />
              </span>
            </div>
          </div>
          {cover && (
            <div className="relative min-h-[16rem] md:col-span-6">
              {cover.device === "mobile" ? (
                <PhoneFrame
                  className="absolute right-[18%] top-[10%] rotate-6 transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:rotate-3"
                  style={{ height: "115%" }}
                >
                  <img src={cover.src} alt="" loading="lazy" className="block h-full w-full object-cover object-top" />
                </PhoneFrame>
              ) : (
                <BrowserFrame
                  address={addressFor(next)}
                  className="absolute left-[4%] top-[14%] w-[120%] -rotate-3 transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:-rotate-1"
                >
                  <img src={cover.src} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                </BrowserFrame>
              )}
            </div>
          )}
        </Link>
      </Reveal>
    </section>
  );
}
