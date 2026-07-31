import { Section, SectionHeading } from "@/components/ui";
import { timeline } from "@/lib/content";

export default function Timeline() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02]">
      <Section id="timeline">
        <SectionHeading
          kicker="The Full Story"
          title="A Journey From Class 10 to Company Founder"
          description="From watching a TV news report about YouTubers earning money, to running his own app development company — phase by phase."
        />
        <ol className="relative space-y-8 md:space-y-10">
          {timeline.map((item, i) => (
            <li key={item.phase} className="relative pl-10 md:pl-12">
              <div
                aria-hidden
                className="absolute left-2 top-1.5 h-full w-px bg-gradient-to-b from-emerald-400/40 to-transparent"
              />
              <span
                aria-hidden
                className="absolute left-0 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#060a13]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-400/30">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    {item.phase}
                  </span>
                  <span className="text-xs text-slate-500">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-slate-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
