"use client";

import Link from "next/link";
import CardReveal from "@/components/card-reveal";
import ProjectVisual from "@/components/project-visual";
import { useLanguage, type ProjectId } from "@/lib/i18n";

export default function ProjectDetail({ slug }: { slug: ProjectId }) {
  const { t } = useLanguage();
  const p = t.projects;
  const currentIndex = p.items.findIndex((item) => item.id === slug);
  const project = p.items[currentIndex] ?? p.items[0];
  const nextProject = p.items[(currentIndex + 1) % p.items.length];

  return (
    <article className="relative overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 md:px-10 md:pb-24 md:pt-32 lg:px-16 xl:px-[90px]">
        <Link
          href="/projects"
          className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-on-stage-variant transition-colors duration-150 hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          {p.backToProjects}
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
              {project.kicker}
            </p>
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
              {project.status}
            </span>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-on-stage md:text-[clamp(40px,3.6vw,64px)]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[64ch] text-base font-normal leading-relaxed text-on-stage-variant md:text-xl">
            {project.description}
          </p>

          <dl className="mt-8 grid max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-stage-outline bg-stage-container p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                {p.detail.yearLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-on-stage md:text-base">
                {project.year}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                {p.detail.roleLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-on-stage md:text-base">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                {p.detail.statusLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-on-stage md:text-base">
                {project.status}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-8 max-w-[680px]">
          <ProjectVisual id={project.id} copy={p} />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <CardReveal className="h-full">
            <section className="card-surface h-full rounded-2xl border border-stage-outline bg-stage-container p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-on-stage">
                {p.detail.overviewTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-on-stage-variant">
                {project.overview}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-stage-outline bg-stage-elevated px-3.5 py-1.5 text-xs font-medium text-accent md:text-sm"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          </CardReveal>

          <CardReveal delay={70} className="h-full">
            <section className="card-surface h-full rounded-2xl border border-stage-outline bg-stage-container p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-on-stage">
                {p.detail.highlightsTitle}
              </h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-on-stage-variant">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </CardReveal>
        </div>

        <div className="mt-8 rounded-2xl border border-stage-outline bg-stage-elevated/60 p-6">
          {project.liveUrl || project.repoUrl ? (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover"
                >
                  {p.liveLabel}
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg border border-stage-outline px-5 text-sm font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  {p.repoLabel}
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-on-stage-variant">
              {p.detail.linksPending}
            </p>
          )}
        </div>

        <nav
          aria-label={p.detail.nextProject}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stage-outline/70 pt-8"
        >
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-stage-outline px-5 text-sm font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            {p.backToProjects}
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover"
          >
            {p.detail.nextProject}: {nextProject.title}
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
