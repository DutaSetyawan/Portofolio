"use client";

import { useEffect, useRef, useState } from "react";
import ProjectVisual from "@/components/project-visual";
import { useLanguage, type ProjectEntry } from "@/lib/i18n";

type SectionKey = "problem" | "planning" | "architecture" | "result";

function AccordionIcon({ type }: { type: SectionKey }) {
  const cls = "size-4 shrink-0";
  if (type === "problem") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-error/15 text-error">
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      </span>
    );
  }
  if (type === "planning") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 13h6" />
          <path d="M9 17h4" />
        </svg>
      </span>
    );
  }
  if (type === "architecture") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-on-stage/10 text-on-stage">
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <path d="M7 7h.01" />
          <path d="M7 17h.01" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-status/15 text-status">
      <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </span>
  );
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectEntry;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const p = t.projects;
  const [openKey, setOpenKey] = useState<SectionKey | null>("problem");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && (!active || active === first || !panelRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!active || active === last || !panelRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, []);

  const sections: Array<{ key: SectionKey; label: string; content: string }> = [
    { key: "problem", label: p.detail.sections.problem, content: project.caseStudy.problem },
    { key: "planning", label: p.detail.sections.planning, content: project.caseStudy.planning },
    { key: "architecture", label: p.detail.sections.architecture, content: project.caseStudy.architecture },
    { key: "result", label: p.detail.sections.result, content: project.caseStudy.result },
  ];

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="modal-panel relative flex max-h-[90svh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-stage-outline bg-stage-container shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={p.detail.closeLabel}
          className="absolute right-4 top-4 z-20 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-stage-outline bg-[#0d0b0d]/90 text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto">
          <div className="relative h-[220px] w-full overflow-hidden bg-[#0b1014] sm:h-[280px]">
            <div className="pointer-events-none h-full w-full [&>div]:h-full [&>div]:rounded-none [&>div]:border-0 [&>div>div]:h-full [&>div>div]:min-h-0 [&>div>div]:aspect-auto [&>div>div]:rounded-none">
              <ProjectVisual id={project.id} copy={p} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,11,13,0.18)_0%,rgba(24,20,23,0.6)_55%,rgba(24,20,23,1)_100%)]"
            />
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-stage-outline bg-[#0d0b0d]/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-on-stage">
                  {project.year}
                </span>
                <span className="rounded-full border border-accent/40 bg-[#1a130e]/95 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                  {project.status}
                </span>
                <span className="rounded-full border border-stage-outline bg-[#0d0b0d]/90 px-2.5 py-0.5 text-[11px] font-medium text-on-stage-variant">
                  {project.role}
                </span>
              </div>
              <h2
                id="project-modal-title"
                className="mt-2.5 font-serif text-3xl font-semibold leading-[1.08] text-on-stage sm:text-4xl"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-7">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                {p.detail.overviewTitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-on-stage-variant sm:text-base">
                {project.overview}
              </p>
            </div>

            <div className="space-y-2.5">
              {sections.map((section) => {
                const isOpen = openKey === section.key;
                return (
                  <div
                    key={section.key}
                    className={`rounded-xl border transition-colors duration-150 ${
                      isOpen
                        ? "border-accent/45 bg-stage-elevated"
                        : "border-stage-outline bg-stage-elevated/60 hover:border-stage-outline/90"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${project.id}-${section.key}`}
                      onClick={() =>
                        setOpenKey((prev) =>
                          prev === section.key ? null : section.key,
                        )
                      }
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <AccordionIcon type={section.key} />
                        <span className="text-sm font-semibold text-on-stage sm:text-[15px]">
                          {section.label}
                        </span>
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        width={18}
                        height={18}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={`shrink-0 text-on-stage-variant transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-accent" : ""
                        }`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    <div
                      id={`panel-${project.id}-${section.key}`}
                      aria-hidden={!isOpen}
                      className="grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 pl-[64px] text-sm leading-relaxed text-on-stage-variant">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                {p.detail.techTitle}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-stage-outline bg-stage-elevated px-3.5 py-1.5 text-xs font-medium text-accent sm:text-sm"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-2.5 border-t border-stage-outline/70 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover sm:text-sm"
                  >
                    {p.liveLabel}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-stage-outline bg-stage-elevated px-5 text-xs font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent sm:text-sm"
                  >
                    {p.repoLabel}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
