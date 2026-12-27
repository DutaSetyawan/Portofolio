"use client";

import Link from "next/link";
import CardReveal from "@/components/card-reveal";
import ProjectVisual from "@/components/project-visual";
import { useLanguage, type ProjectEntry } from "@/lib/i18n";

const tagClass =
  "rounded-full border border-stage-outline bg-stage-elevated px-3.5 py-1.5 text-xs font-medium text-accent md:text-sm";

function ProjectMeta({
  project,
  viewDetail,
}: {
  project: ProjectEntry;
  viewDetail: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
          {project.kicker}
        </p>
        <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
          {project.status}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-2xl font-semibold leading-[1.15] text-on-stage transition-colors duration-150 group-hover:text-accent md:text-[34px]">
        {project.title}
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

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 transition-transform duration-150 group-hover:translate-x-1 group-hover:underline">
        {viewDetail}
        <span aria-hidden="true">→</span>
      </span>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;
  const [portfolio, cashflow] = p.items;

  return (
    <section id="proyek" className="relative scroll-mt-24 overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 md:pb-24 md:pt-20 lg:px-16 xl:px-[90px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent md:text-sm">
              {p.label}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.12] text-on-stage md:text-[clamp(32px,2.4vw,44px)]">
              {p.title}
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-stage-outline bg-stage-container px-5 text-sm font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            {p.moreCta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:mt-11 md:gap-8">
          {/* Proyek 1: Portofolio pribadi */}
          <CardReveal>
            <Link
              href={`/projects/${portfolio.id}`}
              className="card-interactive group grid grid-cols-1 items-center gap-6 rounded-2xl border border-stage-outline/80 bg-stage-container/50 p-5 hover:bg-stage-container md:grid-cols-[minmax(0,1fr)_minmax(0,340px)] md:gap-x-6 md:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-x-9 lg:p-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,620px)] xl:gap-x-12"
            >
              <div className="order-2 md:order-1">
                <ProjectMeta project={portfolio} viewDetail={p.viewDetail} />
              </div>
              <div className="order-1 md:order-2">
                <ProjectVisual id={portfolio.id} copy={p} />
              </div>
            </Link>
          </CardReveal>

          {/* Proyek 2: Cashflow */}
          <CardReveal delay={80}>
            <Link
              href={`/projects/${cashflow.id}`}
              className="card-interactive group grid grid-cols-1 items-center gap-6 rounded-2xl border border-stage-outline/80 bg-stage-container/50 p-5 hover:bg-stage-container md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-x-6 md:p-6 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-x-9 lg:p-8 xl:grid-cols-[minmax(0,620px)_minmax(0,1fr)] xl:gap-x-12"
            >
              <ProjectVisual id={cashflow.id} copy={p} />
              <ProjectMeta project={cashflow} viewDetail={p.viewDetail} />
            </Link>
          </CardReveal>
        </div>

        <p className="mt-8 rounded-xl border border-dashed border-stage-outline bg-stage-elevated/50 px-5 py-4 text-sm leading-relaxed text-on-stage-variant">
          {p.wipNote}
        </p>
      </div>
    </section>
  );
}
