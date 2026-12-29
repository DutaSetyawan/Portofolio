"use client";

import CardReveal from "@/components/card-reveal";
import { useLanguage } from "@/lib/i18n";

export default function Education() {
  const { t } = useLanguage();
  const edu = t.education;

  return (
    <section
      id="pendidikan"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-16 xl:px-[90px]">
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent md:text-sm">
          {edu.label}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold leading-[1.12] text-on-stage md:text-[clamp(32px,2.4vw,44px)]">
          {edu.title}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-[minmax(0,536fr)_minmax(0,472fr)] lg:items-start lg:gap-x-12 xl:gap-x-14">
          <div className="flex flex-col gap-5">
            <CardReveal>
              <div className="card-surface rounded-2xl border border-stage-outline bg-stage-container p-5 md:p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  {edu.institusi}
                </h3>

                <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  {edu.fields.map((field) => (
                    <div key={field.label}>
                      <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-on-stage-muted">
                        {field.label}
                      </dt>
                      <dd className="mt-1 text-[15px] font-semibold leading-[1.35] text-on-stage md:text-base">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </CardReveal>

            <div className="grid grid-cols-2 gap-3">
              {edu.stats.map((stat, index) => (
                <CardReveal key={stat.label} delay={index * 60}>
                  <div className="h-full min-w-0 border-t border-stage-outline pt-4">
                    <p className="font-serif text-3xl font-semibold leading-none text-accent md:text-[34px]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-snug text-on-stage-variant md:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </CardReveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-on-stage md:text-2xl">
              {edu.summaryTitle}
            </h3>
            <div className="mt-4 max-w-[62ch] space-y-4 text-base font-normal leading-relaxed text-[#d9d0cc] md:mt-5 md:text-[17px] md:leading-[1.68]">
              {edu.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
