import SiteHeader from "@/components/site-header";
import Contact from "@/components/sections/contact";
import Education from "@/components/sections/education";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <div className="bg-[linear-gradient(180deg,rgba(18,13,16,0.92)_0%,rgba(13,11,13,0)_18%)]">
          <Education />
          <Skills />
          <Projects />
        </div>
        <Contact />
      </main>
    </>
  );
}
