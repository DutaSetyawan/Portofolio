import SiteHeader from "@/components/site-header";
import Contact from "@/components/sections/contact";
import Education from "@/components/sections/education";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import Tools from "@/components/sections/tools";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Education />
        <Skills />
        <Tools />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
