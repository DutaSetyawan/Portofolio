"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

const SECTION_IDS = [
  "tentang",
  "pendidikan",
  "keahlian",
  "proyek",
  "kontak",
] as const;

export default function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");
  const nav = t.header.nav;
  const [activeHref, setActiveHref] = useState("#tentang");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const langBtnBase =
    "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2.5 text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors duration-150 md:min-h-11 md:min-w-11 md:px-3 md:text-xs";
  const langBtnActive = "bg-accent text-on-accent";
  const langBtnIdle = "text-on-stage-variant hover:text-on-stage";

  const navItems = nav.map((item) => {
    const isProjectsLink = item.href === "#proyek";
    const href = isHome
      ? item.href
      : isProjectsLink
        ? "/projects"
        : `/${item.href}`;
    const isActive = isHome
      ? activeHref === item.href
      : isProjectsLink && isProjectsRoute;
    const ariaCurrent: "location" | "page" | undefined = isActive
      ? isHome
        ? "location"
        : "page"
      : undefined;

    return { ...item, href, isActive, ariaCurrent };
  });

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        {t.header.skipToContent}
      </a>

      <header className="fixed inset-x-0 top-3 z-50 px-2.5 md:top-4 md:px-5 lg:px-16 xl:px-[90px]">
        <div className="mx-auto w-full max-w-[1260px] rounded-2xl border border-stage-outline bg-[#111012]/90 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-md">
          <div className="flex h-16 w-full items-center justify-between gap-1.5 px-2.5 sm:px-3 md:h-[72px] md:gap-3 md:px-4 lg:px-7">
            <Link
              href={isHome ? "#tentang" : "/"}
              onClick={() => setMenuOpen(false)}
              className="flex min-w-0 shrink items-center gap-1.5 rounded-lg text-on-stage transition-colors duration-150 hover:text-accent sm:gap-2 lg:gap-2.5"
            >
              <span aria-hidden="true" className="moon-glow inline-flex shrink-0">
                <svg
                  viewBox="0 0 32 32"
                  width={28}
                  height={28}
                  className="size-5 sm:size-6 md:size-7"
                  aria-hidden="true"
                >
                  <defs>
                    <mask id="moon-logo-cut">
                      <rect width="32" height="32" fill="white" />
                      <circle cx="21.5" cy="11.5" r="10.5" fill="black" />
                    </mask>
                  </defs>
                  <circle
                    cx="15"
                    cy="17"
                    r="11"
                    fill="#ffecb3"
                    mask="url(#moon-logo-cut)"
                  />
                </svg>
              </span>
              <span className="truncate whitespace-nowrap font-serif text-[15px] font-semibold tracking-tight sm:text-lg lg:text-2xl">
                Duta Setyawan
              </span>
            </Link>

            <nav aria-label={t.header.navAria} className="hidden md:flex">
              <ul className="flex items-center gap-x-1 lg:gap-x-4 xl:gap-x-7">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.ariaCurrent}
                      className={`relative inline-flex min-h-11 items-center whitespace-nowrap px-1.5 text-[11px] font-semibold uppercase tracking-[0.03em] transition-colors duration-150 lg:px-2 lg:text-sm lg:font-medium lg:tracking-[0.06em] ${
                        item.isActive
                          ? "text-accent after:absolute after:inset-x-1.5 after:bottom-2 after:h-0.5 after:rounded-full after:bg-accent"
                          : "text-on-stage hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div
                role="group"
                aria-label={t.header.langGroupAria}
                className="inline-flex shrink-0 items-center rounded-full border border-stage-outline bg-[#1a1618] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  aria-pressed={lang === "id"}
                  className={`${langBtnBase} ${lang === "id" ? langBtnActive : langBtnIdle}`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`${langBtnBase} ${lang === "en" ? langBtnActive : langBtnIdle}`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? t.header.menuClose : t.header.menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl border border-stage-outline bg-[#1a1618] text-on-stage transition-colors duration-150 hover:border-accent hover:text-accent md:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {menuOpen ? (
                    <>
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </>
                  ) : (
                    <>
                      <path d="M4 7h16" />
                      <path d="M4 12h16" />
                      <path d="M4 17h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              id="mobile-nav"
              aria-label={t.header.navAria}
              className="border-t border-stage-outline/80 px-4 py-3 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.ariaCurrent}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold uppercase tracking-[0.05em] transition-colors duration-150 ${
                        item.isActive
                          ? "bg-accent/15 text-accent"
                          : "text-on-stage hover:bg-stage-container hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
