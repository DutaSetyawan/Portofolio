"use client";

import Link from "next/link";
import { useState } from "react";
import CardReveal from "@/components/card-reveal";
import ProjectModal from "@/components/project-modal";
import ProjectVisual from "@/components/project-visual";
import { useLanguage, type ProjectId } from "@/lib/i18n";

export default function ProjectsArchive() {
  const { t } = useLanguage();
  const p = t.projects;
  const [selectedId, setSelectedId] = useState<ProjectId | null>(null);
  const selectedProject =
    selectedId ? p.items.find((item) => item.id === selectedId) ?? null : null;

  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 md:px-10 md:pb-24 md:pt-32 lg:px-16 xl:px-[90px]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-on-stage-variant transition-colors duration-150 hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          {p.backToHome}
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent md:text-sm">
              {p.label}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold leading-[1.08] text-on-stage md:text-[clamp(40px,3.6vw,64px)]">
              {p.pageTitle}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base font-normal leading-relaxed text-on-stage-variant md:text-lg">
              {p.pageSubtitle}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-stage-outline bg-stage-container px-4 py-1.5 text-xs font-medium text-on-stage-variant md:text-sm">
            {p.statusSummary}
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-6">
          {p.items.map((project, index) => (
            <CardReveal key={project.id} delay={index * 70}>
              <article className="card-interactive group relative grid w-full grid-cols-1 items-center gap-6 rounded-2xl border border-stage-outline/80 bg-stage-container/60 p-5 text-left hover:bg-stage-container md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-x-6 md:p-6 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-x-9 lg:p-8 xl:grid-cols-[minmax(0,620px)_minmax(0,1fr)]">
                <ProjectVisual id={project.id} copy={p} />

                <div className="flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                      {project.kicker}
                    </p>
                    <span className="font-mono text-xs text-on-stage-muted">
                      {project.year}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-2xl font-semibold leading-[1.15] text-on-stage md:text-3xl">
                    <button
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className="text-left transition-colors duration-150 after:absolute after:inset-0 group-hover:text-accent"
                    >
                      {project.title}
                    </button>
                  </h2>
                  <p className="mt-2.5 max-w-[54ch] text-sm font-normal leading-relaxed text-on-stage-variant md:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-stage-outline bg-stage-elevated px-3 py-1 text-xs font-medium text-accent"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden="true"
                    className="mt-5 inline-flex items-center text-sm font-semibold text-accent underline-offset-4 group-hover:underline"
                  >
                    {p.viewDetail}
                  </span>
                </div>
              </article>
            </CardReveal>
          ))}

          <CardReveal delay={p.items.length * 70}>
            <div className="flex min-h-[180px] flex-col justify-center rounded-2xl border border-dashed border-stage-outline bg-stage-elevated/40 p-8 text-center">
              <h2 className="font-serif text-2xl font-semibold text-on-stage">
                {p.comingSoonTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-on-stage-variant md:text-base">
                {p.comingSoonDesc}
              </p>
            </div>
          </CardReveal>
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
