"use client";

import Link from "next/link";
import { useState } from "react";
import CardReveal from "@/components/card-reveal";
import ProjectModal from "@/components/project-modal";
import ProjectVisual from "@/components/project-visual";
import { useLanguage, type ProjectEntry, type ProjectId } from "@/lib/i18n";

const tagClass =
  "rounded-full border border-stage-outline bg-stage-elevated px-3.5 py-1.5 text-xs font-medium text-accent md:text-sm";

function ProjectMeta({
  project,
  viewDetail,
  onOpen,
}: {
  project: ProjectEntry;
  viewDetail: string;
  onOpen: () => void;
}) {
  return (
    <div>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
        {project.kicker}
      </p>

      <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-[1.15] text-on-stage md:text-[34px]">
        <button
          type="button"
          onClick={onOpen}
          className="text-left transition-colors duration-150 after:absolute after:inset-0 group-hover:text-accent"
        >
          {project.title}
        </button>
      </h3>
      <p className="mt-3 max-w-[56ch] text-base font-normal leading-relaxed text-on-stage-variant md:text-[17px]">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className={tagClass}>
            {tag}
          </li>
        ))}
      </ul>

      <span
        aria-hidden="true"
        className="mt-6 inline-flex items-center text-sm font-semibold text-accent underline-offset-4 group-hover:underline"
      >
        {viewDetail}
      </span>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;
  const [selectedId, setSelectedId] = useState<ProjectId | null>(null);
  const selectedProject =
    selectedId ? p.items.find((item) => item.id === selectedId) ?? null : null;

  return (
    <section
      id="proyek"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 md:pb-24 md:pt-20 lg:px-16 xl:px-[90px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent md:text-sm">
              {p.label}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.12] text-on-stage md:text-[clamp(32px,2.4vw,44px)]">
              {p.title}
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-full border border-stage-outline bg-stage-container px-5 text-sm font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            {p.moreCta}
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:mt-11 md:gap-8">
          {p.items.slice(0, 2).map((project, index) => {
            const visualFirstOnDesktop = index % 2 === 1;
            const openModal = () => setSelectedId(project.id);

            return (
              <CardReveal key={project.id} delay={index * 70}>
                <article
                  className={`card-interactive group relative grid w-full grid-cols-1 items-center gap-6 rounded-2xl border border-stage-outline/80 bg-stage-container/50 p-5 text-left hover:bg-stage-container md:gap-x-6 md:p-6 lg:gap-x-9 lg:p-8 xl:gap-x-12 ${
                    visualFirstOnDesktop
                      ? "md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,620px)_minmax(0,1fr)]"
                      : "md:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,620px)]"
                  }`}
                >
                  {visualFirstOnDesktop ? (
                    <>
                      <ProjectVisual id={project.id} copy={p} />
                      <ProjectMeta
                        project={project}
                        viewDetail={p.viewDetail}
                        onOpen={openModal}
                      />
                    </>
                  ) : (
                    <>
                      <div className="order-2 md:order-1">
                        <ProjectMeta
                          project={project}
                          viewDetail={p.viewDetail}
                          onOpen={openModal}
                        />
                      </div>
                      <div className="order-1 md:order-2">
                        <ProjectVisual id={project.id} copy={p} />
                      </div>
                    </>
                  )}
                </article>
              </CardReveal>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
