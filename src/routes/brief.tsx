import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Availability } from "@/components/Availability";
import { Btn, inkFrom } from "@/components/Btn";
import { getProjectById } from "@/data/projects";
import { shotsFor, splitTitle } from "@/data/projectShots";
import { CV_URL, EMAIL, SKILLS, SOCIALS, TIMELINE } from "@/data/site";

export const Route = createFileRoute("/brief")({
  component: Brief,
  head: () => ({
    meta: [
      { title: "Akram Said Seghir in 30 seconds" },
      {
        name: "description",
        content:
          "One page: Full-Stack Software Engineer, top projects, experience, stack and contact. Open to remote and relocation.",
      },
      { property: "og:title", content: "Akram Said Seghir in 30 seconds" },
      { property: "og:url", content: "https://akram-saidseghir.com/brief" },
    ],
  }),
});

const TOP = [
  { id: "fennec", why: "Travel app I led from first commit to 15K+ downloads on iOS and Android." },
  {
    id: "ig-automation",
    why: "My own Instagram automation platform, running in production every day.",
  },
  { id: "devfest", why: "Event platform more than 1,000 attendees used to book their place." },
];

function Countdown() {
  const [left, setLeft] = useState(30);
  useEffect(() => {
    if (!left) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return (
    <div aria-hidden className="relative h-9 border-b-[1.5px] border-ink print:hidden">
      <span
        className="absolute inset-0 origin-left bg-ink transition-transform duration-1000 ease-linear"
        style={{ transform: `scaleX(${(30 - left) / 30})` }}
      />
      <span className="relative flex h-full items-center justify-between px-4 text-white mix-blend-difference md:px-8">
        <span>{left ? "Reading time" : "That's me."}</span>
        <span className="tabular-nums">{left ? `${left}s left` : "Shall we talk?"}</span>
      </span>
    </div>
  );
}

function Brief() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="dots min-h-svh px-[var(--gutter)] pb-16 pt-24 print:bg-none print:p-0">
      <article className="mx-auto max-w-[62rem] border-[1.5px] border-ink bg-paper print:border-0">
        <Countdown />
        <div className="p-5 md:p-10 print:p-0">
          <header className="flex items-start justify-between gap-6">
            <div>
              <h1 className="type-big">Akram Said Seghir</h1>
              <p className="type-mid mt-3">Full-stack software engineer</p>
            </div>
            <img
              src="/myphoto.jpg"
              alt="Akram Said Seghir"
              className="mono aspect-square w-20 shrink-0 object-cover brightness-125 md:w-32"
              style={{ objectPosition: "50% 25%" }}
            />
          </header>

          <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-[1.5fr_1fr] print:grid-cols-[1.5fr_1fr]">
            <section>
              <h2 className="type-mid border-b-[1.5px] border-ink pb-2">Three projects</h2>
              <ul>
                {TOP.map(({ id, why }) => {
                  const p = getProjectById(id)!;
                  return (
                    <li key={id} className="border-b border-ink">
                      <Link
                        to="/projects/$id"
                        params={{ id }}
                        viewTransition={{ types: ["page"] }}
                        className="flex gap-4 py-3 transition-colors hover:bg-ink hover:text-paper"
                      >
                        <img
                          src={shotsFor(p).shots[0].src}
                          alt=""
                          className="h-16 w-24 shrink-0 border border-black object-cover object-top"
                        />
                        <span>
                          <strong className="text-lg leading-tight">{splitTitle(p).name}</strong>
                          <span className="block leading-snug">{why}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <h2 className="type-mid mt-8 border-b-[1.5px] border-ink pb-2">
                Experience and study
              </h2>
              <ul>
                {TIMELINE.map((t) => (
                  <li
                    key={t.role}
                    className="flex flex-wrap justify-between gap-x-6 border-b border-ink py-2"
                  >
                    <span>
                      <strong>{t.role}</strong>, {t.place.split(",")[0]}
                      {t.role.startsWith("Master") && " (ranked 1st)"}
                    </span>
                    <span>{t.date}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-col gap-8">
              <section id="contact">
                <h2 className="type-mid border-b-[1.5px] border-ink pb-2">Contact</h2>
                <Availability className="mt-3" />
                <p className="mt-4 break-all">{EMAIL}</p>
                <p className="mt-1 flex gap-4">
                  {SOCIALS.slice(0, 2).map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {s.label}
                    </a>
                  ))}
                </p>
              </section>
              <section>
                <h2 className="type-mid border-b-[1.5px] border-ink pb-2">Stack</h2>
                <dl>
                  {SKILLS.map((g) => (
                    <div key={g.label} className="border-b border-ink py-2 leading-snug">
                      <dt className="inline font-bold">{g.label}: </dt>
                      <dd className="inline">{g.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <section>
                <h2 className="type-mid border-b-[1.5px] border-ink pb-2">Languages</h2>
                <p className="mt-2">Arabic (native), English (B1–B2), French (limited working)</p>
              </section>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 print:hidden">
            <Btn href={CV_URL} download>
              Download CV
            </Btn>
            <button
              type="button"
              onClick={copy}
              onPointerEnter={inkFrom}
              className="btn btn-line"
              aria-live="polite"
            >
              {copied ? "Address copied" : "Copy my email"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              onPointerEnter={inkFrom}
              className="btn btn-line"
            >
              Print this page
            </button>
            <Link to="/" viewTransition={{ types: ["fold"] }} className="btn btn-line">
              Unfold the full site
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
