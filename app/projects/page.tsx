import type { Metadata } from "next";
import ProjectsArchive from "@/components/projects-archive";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Proyek · Duta Setyawan",
  description:
    "Kumpulan karya pilihan desain UI/UX, pengembangan front-end, dan aplikasi mobile oleh Duta Setyawan.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <ProjectsArchive />
      </main>
    </>
  );
}
