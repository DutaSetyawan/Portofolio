"use client";

import Image from "next/image";
import Starfield from "@/components/starfield";
import { useLanguage } from "@/lib/i18n";
import type { DictionaryCopy, ProjectId } from "@/lib/i18n-data";
import portrait from "@/public/portrait.jpg";

type ProjectsCopy = DictionaryCopy["projects"];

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

  const mock = copy.cashflow.mock;

  return (
    <div className="@container overflow-hidden rounded-2xl">
      <div className="flex min-h-[340px] flex-col items-center justify-center gap-5 rounded-2xl bg-[#dfeee6] px-6 py-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] sm:aspect-[5/4] sm:min-h-0">
        <div className="w-full max-w-[300px] text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#124936]">
            {copy.cashflow.panelKicker}
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold leading-[1.08] text-[#0f3b2e] @sm:text-3xl">
            {copy.cashflow.panelTitle[0]} {copy.cashflow.panelTitle[1]}{" "}
            {copy.cashflow.panelTitle[2]}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#124936]">
            {copy.cashflow.panelNote}
          </p>
        </div>

        {/* Mockup aplikasi */}
        <div className="w-full min-w-0 max-w-[332px] rounded-2xl border border-[#d9e6de] bg-white px-4 py-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-semibold text-[#0f3b2e]">
              {mock.app}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#124936]">
              {mock.sample}
            </span>
          </div>

          <div className="mt-2.5 rounded-xl bg-[#124936] px-3.5 py-2.5 text-white">
            <p className="text-xs font-medium text-white/90">{mock.netLabel}</p>
            <p className="mt-0.5 font-serif text-2xl font-semibold leading-none md:text-[28px]">
              {mock.netValue}
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[#dfeee6] px-2.5 py-1.5">
              <p className="text-[11px] font-medium text-[#124936]">
                {mock.incomeLabel}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#0f3b2e]">
                {mock.incomeValue}
              </p>
            </div>
            <div className="rounded-lg bg-[#dfeee6] px-2.5 py-1.5">
              <p className="text-[11px] font-medium text-[#124936]">
                {mock.expenseLabel}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#0f3b2e]">
                {mock.expenseValue}
              </p>
            </div>
          </div>

          <div className="mt-3">
            <p className="text-xs font-semibold text-[#0f3b2e]">{mock.recent}</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-xs font-normal text-[#124936]">
                {mock.recentItem}
              </span>
              <span className="text-xs font-semibold text-[#0f3b2e]">
                {mock.recentValue}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
