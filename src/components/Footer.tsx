import { Smartphone } from "lucide-react";
import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-white/[0.02]">
      <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-6 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600">
              <Smartphone className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                Amit Kumar Verma&apos;s Journey
              </p>
              <p className="text-xs text-slate-500">
                A founder story recap
              </p>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            <p>
              Based on the interview with{" "}
              <a
                href={profile.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-400 underline-offset-4 hover:underline"
              >
                {profile.channel}
              </a>
            </p>
            <p className="mt-1">
              Company: {profile.company} · {profile.currentCity}, UP
            </p>
          </div>
        </div>
        <p className="mt-8 border-t border-white/5 pt-6 text-xs leading-relaxed text-slate-600">
          This is an editorial profile based on a public interview. Figures and
          details reflect what was stated during the conversation and may not
          be fully verified. Built as a mobile-first blog post demo with
          Next.js + Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
