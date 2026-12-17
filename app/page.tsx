import { site } from "@/content/site";
import { searchEntries } from "@/lib/search";
import Footer from "./_components/Footer";
import LeftColumn from "./_components/LeftColumn";
import Navbar from "./_components/Navbar";

export default function Home() {
  return (
    <div id="top" className="mx-auto w-full max-w-[1240px] px-5 pt-28 pb-16 lg:pt-[161px]">
      <Navbar entries={searchEntries(site)} />
      <main className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <LeftColumn />
        <div className="flex flex-col gap-24">
          <section id="work" className="scroll-mt-28" />
          <section id="competencies" className="scroll-mt-28" />
          <section id="projects" className="scroll-mt-28" />
          <section id="about" className="scroll-mt-28" />
          <section id="contact" className="scroll-mt-28" />
        </div>
      </main>
      <div className="mt-[72px]">
        <Footer />
      </div>
    </div>
  );
}
