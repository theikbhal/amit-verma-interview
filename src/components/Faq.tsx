import { ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02]">
      <Section id="faq">
        <SectionHeading
          kicker="FAQ"
          title="Questions Beginners Ask"
          description="Practical answers based on Amit's experience — for anyone starting in app development."
        />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] transition-colors open:border-emerald-400/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-white sm:text-base [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-4 w-4 shrink-0 text-emerald-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>
    </div>
  );
}
