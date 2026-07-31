import { Trophy } from "lucide-react";
import { Section, SectionHeading, Kicker } from "@/components/ui";
import { journeySteps, achievements, skillsTable } from "@/lib/content";

export default function Journey() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02]">
      <Section>
        <SectionHeading
          kicker="Play by Play"
          title="Step-by-Step Journey"
          description="The exact sequence of actions that took Amit from a school student watching YouTube to running a company."
        />
        <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-2">
          {journeySteps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-400/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-xs font-bold text-emerald-300">
                  {i + 1}
                </span>
                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 pl-10 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

export function Achievements() {
  return (
    <Section>
      <SectionHeading
        kicker="Milestones"
        title="Major Achievements"
        description="What this journey has already produced — most of it before finishing college."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {achievements.map((achievement) => (
          <div
            key={achievement}
            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-emerald-400/30"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600">
              <Trophy className="h-4 w-4 text-white" />
            </span>
            <p className="text-sm leading-snug text-slate-300">{achievement}</p>
          </div>
        ))}
      </div>
      <Kicker className="mt-10 mb-3">17 Skills, One Journey</Kicker>
      <p className="mb-5 text-sm text-slate-400 sm:text-base">
        From YouTube and video editing to Java, Android, PHP/Laravel, publishing,
        ad monetization, ASO, client management and entrepreneurship — here is
        the complete skills timeline:
      </p>
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <div className="max-h-[26rem] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-[#0b1120]">
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Skill</th>
              </tr>
            </thead>
            <tbody>
              {skillsTable.map((row) => (
                <tr
                  key={row.stage}
                  className="border-b border-white/5 bg-white/[0.02] transition-colors last:border-0 hover:bg-emerald-400/5"
                >
                  <td className="px-4 py-2.5 font-mono text-xs text-emerald-400">
                    {String(row.stage).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-slate-300">
                    {row.skill}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
