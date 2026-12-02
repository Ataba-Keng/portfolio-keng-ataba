import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getPortfolioContent } from "@/lib/content";

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero hero={content.hero} />
        <About paragraphs={content.about.paragraphs} timeline={content.about.timeline} />
        <Projects projects={content.projects} />
        <Skills skillGroups={content.skillGroups} />
        <Contact socials={content.socials} />
      </main>
      <Footer />
    </>
  );
}
