import Header from "@/components/Header";
import Hero from "@/components/Hero";
import VideoEmbed from "@/components/VideoEmbed";
import Profile from "@/components/Profile";
import Timeline from "@/components/Timeline";
import SkillStages from "@/components/SkillStages";
import Journey, { Achievements } from "@/components/Journey";
import Principles from "@/components/Principles";
import Income from "@/components/Income";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <VideoEmbed />
        <Profile />
        <Timeline />
        <SkillStages />
        <Journey />
        <Achievements />
        <Principles />
        <Income />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
