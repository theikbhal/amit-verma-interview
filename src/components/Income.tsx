import { IndianRupee, Info, TrendingUp, Wallet } from "lucide-react";
import { Section, SectionHeading, Kicker } from "@/components/ui";
import { incomeHighlights, incomeReportNotes, quotes } from "@/lib/content";

const highlightIcons = [Wallet, TrendingUp, IndianRupee];

export default function Income() {
  return (
    <Section id="income">
      <SectionHeading
        kicker="Money Matters"
        title="How He Makes Money"
        description="Amit earns through three channels — ads on his own apps, selling source code, and building apps for clients."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {incomeHighlights.map((item, i) => {
          const Icon = highlightIcons[i];
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-400/30"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">
                {item.title}
              </h3>
              <div className="mt-1 text-2xl font-bold text-emerald-400">
                {item.amount}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-5 md:p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Reinvesting Instead of Spending
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              When the money started coming in, Amit didn&apos;t blow it. He bought a{" "}
              <span className="font-medium text-white">house in Lucknow</span>{" "}
              — his family&apos;s first — and a{" "}
              <span className="font-medium text-white">car</span>, and put the
              rest back into an office and company growth. His goal: build a
              proper Lucknow-based company.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Kicker className="mb-3">Income Report Notes</Kicker>
        <ul className="space-y-2">
          {incomeReportNotes.map((note) => (
            <li
              key={note}
              className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
              {note}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <Kicker className="mb-3">In His Own Words</Kicker>
        <div className="space-y-4">
          {quotes.map((quote) => (
            <blockquote
              key={quote}
              className="rounded-2xl border-l-2 border-emerald-400 bg-white/[0.03] px-5 py-4 text-sm italic leading-relaxed text-slate-300 sm:text-base"
            >
              &ldquo;{quote}&rdquo;
            </blockquote>
          ))}
        </div>
      </div>
    </Section>
  );
}
