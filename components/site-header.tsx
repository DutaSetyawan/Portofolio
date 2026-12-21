import Starfield from "@/components/starfield";

const navigation = [
  { label: "Tentang", href: "#tentang" },
  { label: "Pendidikan", href: "#pendidikan" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 md:top-4 md:px-[90px]">
      <div className="relative mx-auto w-full max-w-[1260px] overflow-hidden rounded-2xl border border-[#2e272b] bg-[#111111]/95 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <Starfield count={18} seed={3} className="opacity-80" />

        <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 md:h-[76px] md:flex-nowrap md:px-[28px] md:py-0">
          <a
            href="#tentang"
            className="flex items-center gap-2 text-white transition-colors duration-150 hover:text-white sm:gap-2.5"
          >
            <span aria-hidden className="moon-glow inline-flex shrink-0">
              <svg viewBox="0 0 32 32" className="size-6 md:size-[32px]">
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
            <span className="whitespace-nowrap font-serif text-lg font-medium text-white sm:text-xl md:text-[30px]">
              Duta v1,0
            </span>
          </a>

          <nav aria-label="Navigasi utama">
            <ul className="flex flex-wrap items-center gap-3 sm:gap-5 md:gap-[38px]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-150 hover:text-[#beb0b6] sm:text-xs lg:text-[20px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
