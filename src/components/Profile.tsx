import { SectionHeading, Section } from "@/components/ui";
import { profileFields } from "@/lib/content";

export default function Profile() {
  return (
    <Section id="story">
      <SectionHeading
        kicker="At a Glance"
        title="Founder Profile"
        description="A quick summary of who Amit Kumar Verma is and what he has built while still studying."
      />
      <dl className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        {profileFields.map((row, i) => (
          <div
            key={row.field}
            className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 ${
              i > 0 ? "border-t border-white/5" : ""
            }`}
          >
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {row.field}
            </dt>
            <dd className="text-sm font-medium text-slate-200 sm:text-right">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
