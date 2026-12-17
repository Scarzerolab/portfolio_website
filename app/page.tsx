import { site } from "@/content/site";
import { searchEntries } from "@/lib/search";
import About from "./_components/About";
import Competencies from "./_components/Competencies";
import Contact from "./_components/Contact";
import Experience from "./_components/Experience";
import Footer from "./_components/Footer";
import LeftColumn from "./_components/LeftColumn";
import Navbar from "./_components/Navbar";
import Projects from "./_components/Projects";

export default function Home() {
  return (
    <div id="top" className="mx-auto w-full max-w-[1240px] px-5 pt-28 pb-16 lg:pt-[161px]">
      <Navbar entries={searchEntries(site)} />
      <main className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <LeftColumn />
        <div className="flex min-w-0 flex-col gap-24">
          <Experience />
          <Competencies />
          <Projects />
          <About />
          <Contact />
        </div>
      </main>
      <div className="mt-[72px]">
        <Footer />
      </div>
    </div>
  );
}
