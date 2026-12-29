"use client";

import CardReveal from "@/components/card-reveal";
import TechIcon, { type TechName } from "@/components/tech-icon";
import { useLanguage } from "@/lib/i18n";

const stackIcons: TechName[][] = [
  ["react", "nextjs", "typescript", "tailwind"],
  ["figma"],
  ["flutter", "dart"],
  ["gemini", "mongodb", "storage", "serverless"],
];

const spanClasses = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];

export default function Skills() {
  const { t } = useLanguage();
  const section = t.skills;

  return (
    <section
      id="keahlian"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-16 xl:px-[90px]">
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent md:text-sm">
          {section.label}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.12] text-on-stage md:text-[clamp(32px,2.4vw,44px)]">
          {section.title}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-12">
          {section.items.map((skill, index) => {
            const stack = section.stacks[index];
            const icons = stackIcons[index] ?? [];
            const span = spanClasses[index] ?? "md:col-span-6";

            return (
              <CardReveal
                key={skill.title}
                delay={index * 65}
                className={`h-full ${span}`}
              >
                <div className="card-surface flex h-full flex-col justify-between rounded-2xl border border-stage-outline bg-stage-container p-6 md:p-7">
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-[1.15] text-on-stage md:text-2xl">
                      {skill.title}
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-sm font-normal leading-relaxed text-on-stage-variant md:text-[15px]">
                      {skill.description}
                    </p>
                  </div>

                  {stack && (
                    <div className="mt-6 border-t border-stage-outline/50 pt-4">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                        {stack.title}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2.5">
                        {stack.items.map((name, itemIndex) => (
                          <li
                            key={name}
                            className="inline-flex items-center gap-2 rounded-lg border border-stage-outline/60 bg-stage-elevated px-3 py-1.5"
                          >
                            <TechIcon name={icons[itemIndex]} />
                            <span className="text-sm font-medium text-on-stage">
                              {name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
