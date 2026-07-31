import { Section, SectionHeading } from "@/components/ui";
import { principles } from "@/lib/content";

const icons = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
];

export default function Principles() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02]">
      <Section>
        <SectionHeading
          kicker="Lessons"
          title="Important Principles Behind His Success"
          description="The mindset and rules Amit followed that turned a hobby into a business."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((principle, i) => (
            <div
              key={principle.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-400/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 font-mono text-xs font-bold text-emerald-300">
                  {icons[i]}
                </span>
                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {principle.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
