import { MapPin, GraduationCap, Building2 } from "lucide-react";
import { heroStats, profile } from "@/lib/content";
import { Pill } from "@/components/ui";

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[100px]" />
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-teal-500/10 blur-[80px]" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 pt-10 pb-12 sm:px-6 sm:pt-14 md:px-8 md:pt-20 md:pb-20">
        <div className="flex flex-wrap items-center gap-2">
          <Pill className="border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
            Founder Story
          </Pill>
          <Pill>Interview at Satish K Videos</Pill>
        </div>

        <h1 className="mt-6 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
          How a 19-Year-Old Student Earns{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
            ₹3–4 Lakh/Month
          </span>{" "}
          Building Android Apps
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          The complete journey of{" "}
          <span className="font-medium text-slate-200">{profile.name}</span> —
          a BCA student from Lucknow who learned Android development while in
          school, built 15+ apps, founded a company and never let studies get
          in the way of building a business.
        </p>

        <div className="mt-6 flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:items-center">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-emerald-400" />
            {profile.nativePlace} → {profile.currentCity}
          </span>
          <span className="hidden text-slate-600 sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4 text-emerald-400" />
            {profile.education}
          </span>
          <span className="hidden text-slate-600 sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-emerald-400" />
            {profile.company}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center sm:p-5"
            >
              <div className="text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
