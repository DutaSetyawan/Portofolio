const navigation = [
  { label: "Tentang", href: "#tentang" },
  { label: "Pendidikan", href: "#pendidikan" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stage-outline bg-stage/95">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-6 md:h-[72px] md:px-12">
        <a
          href="#tentang"
          className="font-serif text-lg tracking-tight text-on-stage transition-colors duration-150 hover:text-white md:text-2xl"
        >
          Duta Setyawan
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-4 md:gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-stage/85 transition-colors duration-150 hover:text-white md:text-[11px]"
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
