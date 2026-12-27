"use client";

import { useEffect, useRef, useState } from "react";
import CardReveal from "@/components/card-reveal";
import ContactForm from "@/components/contact-form";
import Starfield from "@/components/starfield";
import { useLanguage } from "@/lib/i18n";

const CONTACT_EMAIL = "dutasetyawan1203@gmail.com";

const SOCIAL_LINKS: Array<{ label: string; href: string }> = [
  { label: "GitHub", href: "https://github.com/DutaSetyawan" },
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/YOUR_USERNAME" },
];

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable (non-HTTPS or blocked); user can still use mailto link.
      setCopied(false);
    }
  }

  return (
    <section
      id="kontak"
      className="relative z-10 scroll-mt-24 overflow-hidden bg-[#040303] text-on-stage"
    >
      <Starfield count={42} seed={23} />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-8 pt-16 md:px-10 md:pb-0 md:pt-20 lg:px-16 xl:px-[90px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,480fr)_minmax(0,660fr)] lg:gap-x-12 xl:gap-x-14">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent md:text-sm">
              {c.label}
            </p>
            <h2 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] text-on-stage md:text-6xl lg:text-[clamp(56px,4.8vw,92px)]">
              {c.titleLines[0]}
              <br />
              {c.titleLines[1]}
            </h2>
            <p className="mt-5 max-w-[50ch] text-base font-normal leading-relaxed text-on-stage-variant md:text-xl">
              {c.tagline}
            </p>

            <div className="mt-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-on-stage-variant">
                {c.emailLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all font-serif text-xl font-semibold text-on-stage underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline md:text-2xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-stage-outline bg-stage-elevated px-3.5 py-2 text-xs font-semibold text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  {copied ? c.emailCopied : c.copyEmail}
                </button>
              </div>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? c.emailCopied : ""}
              </span>
            </div>
          </div>

          <CardReveal delay={60}>
            <div className="rounded-2xl border border-stage-outline bg-stage-container p-6 md:p-8">
              <ContactForm />
            </div>
          </CardReveal>
        </div>

        <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-stage-outline/70 pb-8 pt-6 font-mono text-xs font-medium uppercase tracking-[0.08em] text-on-stage-variant sm:flex-row sm:items-center md:mt-16 md:pb-12">
          <p>{c.copyright}</p>
          <div className="flex flex-wrap gap-6">
            {SOCIAL_LINKS.length > 0 ? (
              SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {link.label}
                </a>
              ))
            ) : (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors duration-150 hover:text-accent"
              >
                {CONTACT_EMAIL}
              </a>
            )}
          </div>
        </footer>
      </div>
    </section>
  );
}
