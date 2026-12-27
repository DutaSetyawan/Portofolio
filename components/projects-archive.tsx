"use client";

import Link from "next/link";
import CardReveal from "@/components/card-reveal";
import ProjectVisual from "@/components/project-visual";
import { useLanguage } from "@/lib/i18n";

export default function ProjectsArchive() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 md:px-10 md:pb-24 md:pt-32 lg:px-16 xl:px-[90px]">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-on-stage-variant transition-colors duration-150 hover:text-accent"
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
              <Link
                href={`/projects/${project.id}`}
                className="card-interactive group grid grid-cols-1 items-center gap-6 rounded-2xl border border-stage-outline/80 bg-stage-container/60 p-5 hover:bg-stage-container md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-x-6 md:p-6 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-x-9 lg:p-8 xl:grid-cols-[minmax(0,620px)_minmax(0,1fr)]"
              >
                <ProjectVisual id={project.id} copy={p} />

                <div className="flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                      {project.kicker}
                    </p>
                    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      {project.status}
                    </span>
                    <span className="font-mono text-xs text-on-stage-muted">
                      {project.year}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-[1.15] text-on-stage transition-colors duration-150 group-hover:text-accent md:text-3xl">
                    {project.title}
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

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 transition-transform duration-150 group-hover:translate-x-1 group-hover:underline">
                    {p.viewDetail}
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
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
    </section>
  );
}
