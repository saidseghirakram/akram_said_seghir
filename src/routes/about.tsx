import { createFileRoute } from "@tanstack/react-router";
import { FoldOut } from "@/components/about/FoldOut";
import { Portrait } from "@/components/about/Portrait";
import { Timeline } from "@/components/about/Timeline";
import { FlexWord } from "@/components/FlexWord";
import { SKILLS } from "@/data/site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About · Akram Said Seghir" },
      {
        name: "description",
        content:
          "Software Engineer from Algeria. Builder of web, mobile and AI products. Founder of Techverse.",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <main>
      <section className="grid gap-10 px-[var(--gutter)] pb-24 pt-24 lg:min-h-svh lg:grid-cols-[1fr_minmax(20rem,min(38vw,62svh))] lg:items-end lg:gap-16 lg:pb-[var(--gutter)]">
        <div className="flex h-full flex-col justify-between gap-10">
          <p className="type-mid max-w-[26ch] lg:pt-6">
            Engineer, community founder, and first in my master's class. Based in Médéa, Algeria.
          </p>
          <h1 className="flex flex-col gap-[1.6vh]">
            <FlexWord maxVh={20}>I build</FlexWord>
            <FlexWord maxVh={20}>things that</FlexWord>
            <FlexWord maxVh={20}>matter</FlexWord>
          </h1>
        </div>
        <Portrait />
      </section>
      <FoldOut />
      <Timeline />
      <section id="toolkit" className="px-[var(--gutter)] pb-28 md:pb-40">
        <h2 className="type-giant">What I use.</h2>
        <dl className="mt-12 border-t-[1.5px] border-ink">
          {SKILLS.map((g) => (
            <div
              key={g.label}
              className="grid gap-x-10 gap-y-2 border-b-[1.5px] border-ink py-6 md:grid-cols-[12rem_1fr]"
            >
              <dt className="type-mid">{g.label}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="swell cursor-default text-[clamp(1.6rem,3.2vw,3rem)] leading-tight tracking-tight"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
