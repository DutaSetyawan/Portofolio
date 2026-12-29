"use client";

import Image, { type StaticImageData } from "next/image";
import Starfield from "@/components/starfield";
import { useLanguage } from "@/lib/i18n";
import type { DictionaryCopy, ProjectId } from "@/lib/i18n-data";
import cashflowCover from "@/public/projects/cashflow.png";
import ceklabelCover from "@/public/projects/ceklabel.jpg";
import mepayCover from "@/public/projects/mepay.png";
import portrait from "@/public/portrait.jpg";

type ProjectsCopy = DictionaryCopy["projects"];

const IMAGE_COVERS: Record<
  Exclude<ProjectId, "portfolio">,
  { src: StaticImageData; bg: string; alt: (copy: ProjectsCopy) => string }
> = {
  ceklabel: {
    src: ceklabelCover,
    bg: "bg-[#0b1014]",
    alt: (copy) => copy.ceklabel.imageAlt,
  },
  cashflow: {
    src: cashflowCover,
    bg: "bg-[#070d0d]",
    alt: (copy) => copy.cashflow.imageAlt,
  },
  mepay: {
    src: mepayCover,
    bg: "bg-[#0b0608]",
    alt: (copy) => copy.mepay.imageAlt,
  },
};

export default function ProjectVisual({
  id,
  copy,
}: {
  id: ProjectId;
  copy: ProjectsCopy;
}) {
  const { t } = useLanguage();

  if (id === "portfolio") {
    return (
      <div className="@container overflow-hidden rounded-2xl border border-stage-outline bg-[#040303]">
        <div
          aria-hidden="true"
          className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-[#040303] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] sm:aspect-[5/4] sm:min-h-0"
        >
          <Starfield count={18} seed={11} className="opacity-65" />

          <div className="relative z-10 grid flex-1 grid-cols-[minmax(0,1fr)_136px] items-center gap-4 px-5 py-5 @sm:grid-cols-[minmax(0,1fr)_172px] @md:gap-6 @md:px-7 @lg:grid-cols-[minmax(0,1fr)_224px] @lg:px-8">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent @md:text-xs">
                {copy.portfolio.panelKicker}
              </p>
              <p className="mt-2.5 font-serif text-xl font-semibold leading-[1.05] tracking-[-0.01em] text-on-stage @sm:text-2xl @md:text-3xl @lg:text-[38px]">
                Duta Setyawan
              </p>
              <p className="mt-2.5 line-clamp-3 max-w-[30ch] text-[11px] font-normal leading-relaxed text-on-stage-variant @md:text-sm">
                {t.hero.tagline}
              </p>
            </div>

            <div className="w-full">
              <div className="aspect-[427/461] overflow-hidden rounded-t-xl border border-stage-outline bg-stage-container/60">
                <Image
                  src={portrait}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 1024px) 224px, 148px"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center gap-1.5 rounded-b-xl border border-t-0 border-stage-outline bg-stage-elevated px-2 py-1.5">
                <span className="size-1.5 shrink-0 rounded-full bg-status" />
                <span className="truncate text-[8px] font-medium tracking-[0.03em] text-on-stage-variant @md:text-[9px]">
                  {t.hero.caption}
                </span>
              </div>
            </div>
          </div>

          <div className="dawn-gradient h-6 w-full shrink-0 @md:h-9" />
        </div>
      </div>
    );
  }

  const cover = IMAGE_COVERS[id];

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-stage-outline ${cover.bg}`}
    >
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl ${cover.bg} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] sm:aspect-[5/4]`}
      >
        <Image
          src={cover.src}
          alt={cover.alt(copy)}
          placeholder="blur"
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 500px, (min-width: 768px) 340px, 100vw"
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
