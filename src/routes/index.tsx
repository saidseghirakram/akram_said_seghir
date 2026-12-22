import { createFileRoute } from "@tanstack/react-router";
import { InkText } from "@/components/InkText";
import { Hero } from "@/components/home/Hero";
import { Path } from "@/components/home/Path";
import { Pit } from "@/components/home/Pit";
import { Work } from "@/components/home/Ring";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Akram Said Seghir · Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Akram Said Seghir, Full-Stack Software Engineer (React, Next.js, React Native, Node.js). Former Frontend Lead of a travel app with 15K+ downloads. Master's in Software Engineering, ranked 1st. Open to remote and relocation.",
      },
      { property: "og:title", content: "Akram Said Seghir · Full-Stack Software Engineer" },
      {
        property: "og:description",
        content:
          "React, Next.js, React Native and Node.js. Case studies of web and mobile products I've built. Open to remote and relocation.",
      },
    ],
  }),
});

function Home() {
  return (
    <main>
      <Hero />
      <section className="px-[var(--gutter)] py-32 md:py-52">
        <InkText className="type-giant max-w-[24ch] !leading-[0.96]">
          I take products from a blank sheet to something thousands of people carry in their pocket.
        </InkText>
      </section>
      <Work />
      <Pit />
      <Path />
    </main>
  );
}
