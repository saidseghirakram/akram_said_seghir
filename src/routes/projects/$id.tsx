import { useRef } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Btn, inkFrom } from "@/components/Btn";
import { FlexWord } from "@/components/FlexWord";
import { InkText } from "@/components/InkText";
import { Layers } from "@/components/project/Layers";
import { Reel } from "@/components/project/Reel";
import { getProjectById, PROJECTS, type Project } from "@/data/projects";
import { shotsFor, splitTitle } from "@/data/projectShots";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    if (!getProjectById(params.id)) throw notFound();
  },
  head: ({ params }) => {
    const project = getProjectById(params.id);
    return {
      meta: [
        { title: `${project?.title ?? "Project"} · Akram4Dev` },
        { name: "description", content: project?.solution ?? "A case study by Akram Said Seghir." },
        { property: "og:title", content: `${project?.title ?? "Project"} · Case study` },
        { property: "og:description", content: project?.solution ?? "" },
      ],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { id } = Route.useParams();
  const project = getProjectById(id);
  if (!project) return null;
  const i = PROJECTS.indexOf(project);
  // Keyed so every scroll timeline is rebuilt when moving from one project to the next.
  return <Case key={id} project={project} next={PROJECTS[(i + 1) % PROJECTS.length]} />;
}

function Case({ project, next }: { project: Project; next: Project }) {
  const { name } = splitTitle(project);
  const has = <T,>(a?: T[]): a is T[] => !!a && a.length > 0;
  return (
    <main>
      <Opening project={project} />
      <Turn project={project} />
      {has(project.stats) && <Stats stats={project.stats} />}
      {has(project.showcase) && <Reel items={project.showcase} name={name} />}
      {has(project.features) && <Features items={project.features} />}
      {has(project.architecture) && <Layers items={project.architecture} />}
      {has(project.capabilities) && (
        <section className="grid gap-10 px-[var(--gutter)] py-28 md:grid-cols-[1fr_1.4fr] md:py-36">
          <h2 className="type-giant max-w-[7ch]">What it can do.</h2>
          <ul className="border-t-[1.5px] border-ink">
            {project.capabilities.map((c) => (
              <li key={c} className="type-mid border-b-[1.5px] border-ink py-4">
                {c}
              </li>
            ))}
          </ul>
        </section>
      )}
      <Next p={next} />
    </main>
  );
}

function Opening({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);
  const { name, tagline } = splitTitle(project);
  const { device, shots } = shotsFor(project);
  const m = project.meta;
  const facts = [
    ["Role", m?.role],
    ["Year", m?.year],
    ["Client", m?.client],
    ["Platform", m?.platform],
    ["Award", m?.award],
    ["Degree", m?.degree],
    ["Built with", project.stack.join(", ")],
  ].filter((f): f is [string, string] => !!f[1]);
  // A bare github.com link has no repository behind it.
  const repo =
    project.github && new URL(project.github).pathname.length > 1 ? project.github : null;

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const scrollTrigger = {
        trigger: "[data-stage]",
        start: "top bottom",
        end: "top top",
        scrub: true,
      };
      if (device === "mobile") {
        gsap.from("[data-shot]", {
          yPercent: (i) => [70, 25, 95][i],
          rotate: (i) => [-16, 0, 16][i],
          ease: "none",
          scrollTrigger,
        });
      } else {
        gsap.fromTo(
          "[data-shot]",
          { clipPath: "inset(12% 33% 12% 33%)", scale: 1.25 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, ease: "none", scrollTrigger },
        );
      }
    },
    { scope: root },
  );

  return (
    <section ref={root}>
      <div className="flex min-h-[88svh] flex-col justify-between gap-12 px-[var(--gutter)] pb-10 pt-24">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <p className="type-mid max-w-[34ch]">{project.impact}</p>
          <div className="flex flex-wrap gap-3">
            {project.live && (
              <Btn href={project.live} target="_blank" rel="noopener noreferrer">
                {project.live.includes("play.google")
                  ? "Find it on Google Play"
                  : "Visit the live site"}
              </Btn>
            )}
            {repo && (
              <Btn line href={repo} target="_blank" rel="noopener noreferrer">
                Read the code
              </Btn>
            )}
          </div>
        </div>
        <div>
          <p className="type-mid mb-4">{tagline}</p>
          <h1>
            <FlexWord maxVh={42}>{name}</FlexWord>
          </h1>
        </div>
      </div>

      {project.coverImage && (
        <div
          data-stage
          className={`relative h-svh overflow-hidden border-y-[1.5px] border-ink max-md:h-[70svh] ${device === "mobile" ? "dots" : ""}`}
        >
          {device === "mobile" ? (
            <div className="absolute inset-0 flex items-center justify-center gap-[3vw]">
              {[shots[1], shots[0], shots[2]].map(
                (s, i) =>
                  s && (
                    <img
                      key={s.src}
                      data-shot
                      src={s.src}
                      alt=""
                      className={`h-[82%] w-auto max-w-[44vw] border-[1.5px] border-black object-contain ${i === 1 ? "" : "max-md:hidden"}`}
                    />
                  ),
              )}
            </div>
          ) : (
            <img
              data-shot
              src={project.coverImage}
              alt={`${name} main screen`}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
      )}

      <dl className="grid overflow-hidden border-b-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([k, v]) => (
          <div
            key={k}
            className="-mb-[1.5px] -mr-[1.5px] border-b-[1.5px] border-r-[1.5px] border-ink px-[var(--gutter)] py-6 last:flex-1"
          >
            <dt>{k}</dt>
            <dd className="mt-1 text-xl leading-snug [font-variation-settings:'wdth'_90,'wght'_700]">
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Problem on one side of the sheet, answer on the other. The second slides over the first. */
function Turn({ project }: { project: Project }) {
  return (
    <section className="relative">
      <div className="flex min-h-svh flex-col justify-between gap-10 px-[var(--gutter)] pb-14 pt-24 md:sticky md:top-0">
        <h2 className="type-giant">The problem</h2>
        <InkText className="type-big ml-auto max-w-[26ch] !text-[clamp(1.7rem,3.4vw,3.4rem)] !leading-[1.05]">
          {project.problem}
        </InkText>
      </div>
      <div className="inv relative flex min-h-svh flex-col justify-between gap-10 px-[var(--gutter)] pb-14 pt-24">
        <h2 className="type-giant">The answer</h2>
        <p className="type-mid ml-auto max-w-[46ch] !leading-[1.35]">{project.solution}</p>
      </div>
    </section>
  );
}

function Stats({ stats }: { stats: NonNullable<Project["stats"]> }) {
  return (
    <section
      aria-label="Key numbers"
      className="flex flex-wrap overflow-hidden border-b-[1.5px] border-ink"
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="-mr-[1.5px] flex-1 basis-60 border-r-[1.5px] border-ink px-[var(--gutter)] py-10"
        >
          <p className="whitespace-nowrap text-[clamp(4rem,9vw,8.5rem)] leading-[0.85] tracking-tight [font-variation-settings:'wdth'_60,'wght'_1000]">
            {s.value}
          </p>
          <p className="mt-3 text-lg">{s.label}</p>
        </div>
      ))}
    </section>
  );
}

function Features({ items }: { items: NonNullable<Project["features"]> }) {
  return (
    <section className="pb-28 md:pb-36">
      <h2 className="type-giant px-[var(--gutter)] pb-12">What's inside.</h2>
      <ul className="border-t-[1.5px] border-ink">
        {items.map((f) => (
          <li
            key={f.title}
            onPointerEnter={inkFrom}
            onPointerLeave={inkFrom}
            className="btn group !grid !min-h-0 !justify-normal gap-x-10 gap-y-3 !whitespace-normal !border-x-0 !border-t-0 !px-[var(--gutter)] !py-6 !text-[length:inherit] !leading-normal btn-line md:grid-cols-[1.1fr_1.2fr_0.8fr]"
          >
            <h3 className="swell text-[clamp(1.9rem,4vw,3.6rem)] leading-none tracking-tight">
              {f.title}
            </h3>
            <p className="max-w-[52ch] font-normal [font-variation-settings:normal]">
              {f.description}
            </p>
            {f.tags && (
              <p className="[font-variation-settings:normal] md:text-right">{f.tags.join(", ")}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Next({ p }: { p: Project }) {
  const { name, tagline } = splitTitle(p);
  const { device, shots } = shotsFor(p);
  return (
    <Link
      to="/projects/$id"
      params={{ id: p.id }}
      viewTransition={{ types: ["page"] }}
      data-tag="Next sheet"
      className="group block border-t-[1.5px] border-ink px-[var(--gutter)] pb-[var(--gutter)] pt-10"
    >
      <span className="type-mid block">Next: {tagline}</span>
      <span className="my-8 block h-[48svh] overflow-hidden border-[1.5px] border-ink">
        {device === "mobile" ? (
          <span className="dots flex h-full items-start justify-center gap-[3vw] pt-10">
            {shots.slice(0, 5).map((shot, i) => (
              <img
                key={shot.src}
                src={shot.src}
                alt=""
                loading="lazy"
                className={`w-[38vw] shrink-0 border-[1.5px] border-black transition-[translate] duration-1000 ease-out-expo md:w-[15vw] ${i % 2 ? "translate-y-16 group-hover:translate-y-0" : "group-hover:translate-y-10"}`}
              />
            ))}
          </span>
        ) : (
          <img
            src={shots[0].src}
            alt=""
            loading="lazy"
            className="h-full w-full scale-110 object-cover object-top transition-[scale] duration-1000 ease-out-expo group-hover:scale-100"
          />
        )}
      </span>
      <FlexWord maxVh={30} rise={false}>
        {name}
      </FlexWord>
    </Link>
  );
}
