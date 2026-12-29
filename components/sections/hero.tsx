"use client";

import Image from "next/image";
import portrait from "@/public/portrait.jpg";
import Starfield from "@/components/starfield";
import { useLanguage } from "@/lib/i18n";

const HERO_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/DutaSetyawan",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="currentColor"
        aria-hidden="true"
        className="size-[18px]"
      >
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dutasetyawan12/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[18px]"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/duta-setyawan-a86707204/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="currentColor"
        aria-hidden="true"
        className="size-[18px]"
      >
        <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-3.32-1.77-4.86-4.13-4.86-1.9 0-2.75 1.05-3.23 1.78V8.5H9.7c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.48v5.89h3.52v-6.48Z" />
      </svg>
    ),
  },
] as const;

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
                href="/cv/Duta_Setyawan_CV_EN.pdf"
                download="Duta_Setyawan_CV_EN.pdf"
                className="inline-flex min-h-12 items-center justify-center rounded-full px-3 text-sm font-medium text-on-stage-variant underline-offset-4 transition-colors duration-150 hover:text-on-stage hover:underline md:text-[15px]"
              >
                {t.hero.actions.cv}
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {HERO_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-stage-outline bg-stage-container/80 text-on-stage-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-accent hover:bg-stage-elevated hover:text-accent"
                >
                  {social.icon}
                </a>
              ))}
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
                className="size-2 shrink-0 rounded-full bg-status"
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
