const navigation = [
  { label: "Tentang", href: "#tentang" },
  { label: "Pendidikan", href: "#pendidikan" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2e272b] bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 md:h-[116px] md:flex-nowrap md:px-[90px] md:py-0">
        <a
          href="#tentang"
          className="whitespace-nowrap font-serif text-lg font-medium text-white transition-colors duration-150 hover:text-white sm:text-xl md:text-[32px]"
        >
          Duta Setyawan
        </a>

        <nav aria-label="Navigasi utama" className="xl:mr-[182px]">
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
    </header>
  );
}
