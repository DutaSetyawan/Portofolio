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

export default function Skills() {
  const { t } = useLanguage();
  const section = t.skills;

  return (
    <section id="keahlian" className="relative scroll-mt-24 overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-16 xl:px-[90px]">
        <div className="text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent md:text-sm">
            {section.label}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.12] text-on-stage md:text-[clamp(32px,2.4vw,44px)]">
            {section.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
          {section.items.map((skill, index) => {
            const stack = section.stacks[index];
            const icons = stackIcons[index] ?? [];

            return (
              <CardReveal key={skill.title} delay={index * 65} className="h-full">
                <div className="card-surface flex h-full flex-col justify-between rounded-2xl border border-stage-outline bg-stage-container p-6">
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-[1.15] text-on-stage md:text-2xl">
                      {skill.title}
                    </h3>
                    <p className="mt-3 text-sm font-normal leading-relaxed text-on-stage-variant md:text-[15px]">
                      {skill.description}
                    </p>
                  </div>

                  {stack && (
                    <div className="mt-6 border-t border-stage-outline/70 pt-4">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                        {stack.title}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {stack.items.map((name, itemIndex) => (
                          <li key={name} className="flex items-center gap-2.5">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#262027]">
                              <TechIcon name={icons[itemIndex]} />
                            </span>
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
