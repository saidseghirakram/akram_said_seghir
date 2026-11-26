import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export const LIME = "#b5f23d";
export const INK = "#121210";
export const PAPER = "#f3efe6";
export const CREAM = "#f6f1e9";

export const pad = (n: number) => String(n).padStart(2, "0");

export const dots = (color: string) => ({
  backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
  backgroundSize: "22px 22px",
});

export function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-widest"
      style={dark ? { background: INK, color: LIME } : { background: LIME, color: INK }}
    >
      {children}
    </span>
  );
}

export function Marker({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  if (onDark) return <em className="italic" style={{ color: LIME }}>{children}</em>;
  return (
    <em
      className="italic"
      style={{
        backgroundImage: `linear-gradient(transparent 60%, ${LIME} 60%, ${LIME} 92%, transparent 92%)`,
        padding: "0 0.08em",
      }}
    >
      {children}
    </em>
  );
}

export function SectionHead({
  title,
  em,
  aside,
  onDark = false,
}: {
  title: ReactNode;
  em: string;
  aside?: ReactNode;
  onDark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Reveal>
          <h2
            className="display-h text-[clamp(2rem,5vw,3.8rem)]"
            style={onDark ? { color: CREAM } : undefined}
          >
            {title} <Marker onDark={onDark}>{em}</Marker>
          </h2>
        </Reveal>
      </div>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  );
}

export function OutlinedCount({ value, color }: { value: string; color: string }) {
  return (
    <span
      className="font-display text-[4.5rem] leading-none md:text-[6rem]"
      style={{ color: "transparent", WebkitTextStroke: `1px ${color}` }}
    >
      {value}
    </span>
  );
}
