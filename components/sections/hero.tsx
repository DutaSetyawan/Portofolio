"use client";

import Image from "next/image";
import portrait from "@/public/portrait.jpg";
import Starfield from "@/components/starfield";
import { useLanguage } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="tentang"
      className="relative scroll-mt-28 overflow-hidden bg-[#040303] text-on-stage"
    >
      <Starfield count={42} seed={11} />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] items-center px-6 pb-12 pt-28 md:min-h-[min(100svh,880px)] md:px-10 md:pb-14 md:pt-28 lg:px-16 xl:px-[90px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_clamp(280px,34%,400px)] md:gap-10 lg:gap-12">
          <div>
            <h1 className="text-balance font-serif text-5xl font-semibold leading-[1.04] tracking-[-0.01em] text-on-stage sm:text-6xl md:text-[clamp(56px,5vw,84px)]">
              Duta Setyawan
            </h1>

            <p className="mt-6 max-w-[58ch] text-base font-normal leading-relaxed text-on-stage-variant md:mt-7 md:text-xl md:leading-[1.6]">
              {t.hero.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 md:mt-10">
              <a
                href="#proyek"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-on-stage px-6 text-sm font-semibold text-stage transition-colors duration-150 hover:bg-[#eae3dd] md:text-[15px]"
              >
                {t.hero.actions.projects}
              </a>
              <a
                href="#kontak"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-stage-outline bg-stage-container/80 px-6 text-sm font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent md:text-[15px]"
              >
                {t.hero.actions.contact}
              </a>
              <a
                href="#keahlian"
                className="inline-flex min-h-12 items-center justify-center rounded-full px-3 text-sm font-medium text-on-stage-variant underline-offset-4 transition-colors duration-150 hover:text-on-stage hover:underline md:text-[15px]"
              >
                {t.hero.actions.skills}
              </a>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[340px] md:mx-0 md:max-w-none">
            <div className="aspect-[427/461] overflow-hidden rounded-t-2xl border border-stage-outline bg-stage-container/60">
              <Image
                src={portrait}
                alt={t.hero.portraitAlt}
                placeholder="blur"
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 32vw, 340px"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption className="flex min-h-11 items-center gap-2.5 rounded-b-2xl border border-t-0 border-stage-outline bg-stage-elevated px-4 py-2.5">
              <span
                aria-hidden="true"
                className="dot-glow size-2 shrink-0 rounded-full bg-status"
              />
              <span className="text-xs font-medium tracking-[0.04em] text-on-stage-variant">
                {t.hero.caption}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div aria-hidden="true" className="dawn-gradient h-24 w-full md:h-40" />
    </section>
  );
}
