import { Section, Kicker } from "@/components/ui";
import { profile } from "@/lib/content";

export default function VideoEmbed() {
  return (
    <div id="video" className="border-y border-white/5 bg-white/[0.02]">
      <Section className="py-12 md:py-16">
        <Kicker className="mb-4">The Interview</Kicker>
        <h2 className="mb-6 text-xl font-bold text-white sm:text-2xl">
          Watch the full conversation on {profile.channel}
        </h2>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/50">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/0UUcqLPg8eo"
              title="19 Year Old Student Earning 3-4 Lakhs Per Month - Satish K Videos"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Source:{" "}
          <a
            href={profile.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-400 underline-offset-4 hover:underline"
          >
            Satish K Videos on YouTube
          </a>
        </p>
      </Section>
    </div>
  );
}
