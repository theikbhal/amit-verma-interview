import { ArrowDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { skillStages } from "@/lib/content";

export default function SkillStages() {
  return (
    <Section id="skills">
      <SectionHeading
        kicker="Incremental Skill Building"
        title="The Skill Stack, Built Step by Step"
        description="The most valuable part of this journey — every skill was added one layer at a time. Each stage unlocked the next."
      />
      <div className="space-y-0">
        {skillStages.map((stage, i) => (
          <div key={stage.stage}>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-400/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-sm font-bold text-white">
                {i + 1}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="text-base font-semibold text-white">
                    {stage.title}
                  </h3>
                  <span className="text-xs text-slate-500">{stage.stage}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {stage.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {i < skillStages.length - 1 && (
              <div className="flex justify-center py-1.5">
                <ArrowDown className="h-4 w-4 text-emerald-400/50" />
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
