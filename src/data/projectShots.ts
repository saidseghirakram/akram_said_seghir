import type { Project } from "@/data/projects";

export type Shot = { src: string; device: "mobile" | "browser" };

const CARD_SHOTS: Record<string, Shot[]> = {
  "psych-ai": [
    { src: "/projectsPhoto/psychology/2.png", device: "browser" },
    { src: "/projectsPhoto/psychology/4.png", device: "browser" },
  ],
};

export function shotsFor(p: Project): { device: Shot["device"]; shots: Shot[] } {
  const override = CARD_SHOTS[p.id];
  if (override) return { device: override[0].device, shots: override };

  const items = (p.showcase ?? []).filter((s) => s.image);
  const mobileCount = items.filter((s) => s.device === "mobile").length;
  const device: Shot["device"] = mobileCount > items.length / 2 ? "mobile" : "browser";
  const coverDevice = items.find((s) => s.image === p.coverImage)?.device ?? device;
  const rest = items
    .filter((s) => s.image !== p.coverImage)
    .map((s) => ({ src: s.image!, device: s.device ?? device }));
  return { device, shots: [{ src: p.coverImage!, device: coverDevice }, ...rest] };
}

export function addressFor(p: Project): string {
  return p.live ? new URL(p.live).hostname : `case-study / ${p.id}`;
}

export function splitTitle(p: Project): { name: string; tagline: string } {
  const [name, ...rest] = p.title.split(":");
  return { name: name.trim(), tagline: rest.join(":").trim() || p.category };
}
