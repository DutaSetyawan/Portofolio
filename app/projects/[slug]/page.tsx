import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/project-detail";
import SiteHeader from "@/components/site-header";
import { dictionary, PROJECT_SLUGS, type ProjectId } from "@/lib/i18n-data";

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = dictionary.id.projects.items.find((item) => item.id === slug);

  if (!project) {
    return { title: "Proyek tidak ditemukan — Duta Setyawan" };
  }

  return {
    title: `${project.title} — Duta Setyawan`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (!PROJECT_SLUGS.includes(slug as ProjectId)) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <ProjectDetail slug={slug as ProjectId} />
      </main>
    </>
  );
}
