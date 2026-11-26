import { Reveal } from "@/components/Reveal";
import { LIME, pad } from "@/components/Brand";

const GROUPS: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"] },
  { label: "Backend", items: ["Node.js", "Express", "REST API", "MongoDB", "PostgreSQL", "Firebase", "Supabase"] },
  { label: "Mobile", items: ["React Native", "Expo", "Cross-platform", "Mobile UI/UX"] },
  { label: "AI / ML", items: ["TensorFlow", "scikit-learn", "Python", "LLM Integration"] },
  { label: "Tools", items: ["Git", "GitHub", "Docker", "Figma", "Vercel"] },
  { label: "Concepts", items: ["System Architecture", "API Design", "Product Development", "UI Engineering"] },
];

export function SkillsCloud() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {GROUPS.map((g, gi) => (
        <Reveal key={g.label} delay={(gi % 3) * 0.05} className="h-full">
          <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-[#b5f23d]/50 md:p-7">
            <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-widest">
              <span style={{ color: LIME }}>{g.label}</span>
              <span className="text-white/40">{pad(g.items.length)}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="cursor-default rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80 transition-colors duration-200 hover:border-[#b5f23d] hover:bg-[#b5f23d] hover:text-[#121210]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
