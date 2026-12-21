import SiteHeader from "@/components/site-header";
import Education from "@/components/sections/education";
import Hero from "@/components/sections/hero";
import Skills from "@/components/sections/skills";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Education />
        <Skills />
      </main>
    </>
  );
}
