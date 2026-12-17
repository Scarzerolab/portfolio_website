import Footer from "./_components/Footer";
import LeftColumn from "./_components/LeftColumn";

export default function Home() {
  return (
    <div id="top" className="mx-auto w-full max-w-[1240px] px-5 pt-28 pb-16 lg:pt-[161px]">
      <main className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <LeftColumn />
        <div className="flex flex-col gap-24">
          <section id="work" />
          <section id="competencies" />
          <section id="projects" />
          <section id="about" />
          <section id="contact" />
        </div>
      </main>
      <div className="mt-[72px]">
        <Footer />
      </div>
    </div>
  );
}
