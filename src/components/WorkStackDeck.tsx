import { ScrollStackDeck } from "@/components/scroll-stack-deck";
import type { PosterTheme, ProjectItem } from "@/components/ProjectPoster";
import { PROJECTS } from "@/data/projects";
import { addressFor, shotsFor, splitTitle } from "@/data/projectShots";

const THEME_CYCLE: PosterTheme[] = ["ink", "lime", "paper"];

const featured = PROJECTS.filter((p) => !!p.coverImage);

const DECK_ITEMS: ProjectItem[] = featured.map((p, i) => {
  const { name, tagline } = splitTitle(p);
  const { device, shots } = shotsFor(p);
  const facts = p.stats && p.stats.length >= 3
    ? p.stats.slice(0, 3).map((s) => ({ label: s.label, value: s.value }))
    : [
        { label: "Role", value: p.meta?.role ?? "—" },
        { label: "Platform", value: p.meta?.platform ?? p.category },
        { label: "Client", value: p.meta?.client ?? "—" },
      ];

  return {
    id: p.id,
    n: String(i + 1).padStart(2, "0"),
    total: featured.length,
    name,
    tagline,
    category: p.category,
    year: p.meta?.year ?? "",
    description: p.impact,
    facts,
    tags: (p.highlights ?? p.stack).slice(0, 4),
    device,
    shots,
    address: addressFor(p),
    link: `/projects/${p.id}`,
    demo: p.live,
    award: p.meta?.award,
    theme: THEME_CYCLE[i % THEME_CYCLE.length],
  };
});

export function WorkStackDeck() {
  return (
    <ScrollStackDeck
      projects={DECK_ITEMS}
      title=""
      subtitle=""
      scrollIndicatorText=""
      showFooter={false}
      enableLenis={false}
    />
  );
}
