const portfolioTags = ["Figma", "UI/UX", "Desain web"];
const cashflowTags = ["Flutter", "Dart"];

export default function Projects() {
  return (
    <section id="proyek" className="bg-surface">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-12 md:py-28">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary-container">
              03 / Project
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-on-surface md:text-[40px] md:leading-[46px]">
              Proyek
            </h2>
          </div>
          <a
            href="#proyek"
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-[2px] bg-primary-container px-4 text-[11px] font-semibold tracking-[0.04em] text-on-primary transition-colors duration-150 hover:bg-primary"
          >
            Lihat semua proyek
          </a>
        </div>

        <div className="mt-8 space-y-12 md:mt-12 md:space-y-16">
          {/* Proyek 1: Portofolio pribadi */}
          <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary-container">
                Konsep Desain Web
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-on-surface md:text-4xl">
                Portofolio pribadi
              </h3>
              <p className="mt-4 max-w-md text-sm leading-6 text-on-surface-variant md:text-[15px]">
                Desain situs satu halaman untuk memperkenalkan latar pendidikan,
                keahlian, dan karya dalam satu alur yang mudah dipindai.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {portfolioTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-surface-container px-3 py-1 text-[10px] font-semibold text-primary-container"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-7">
              <div className="flex aspect-[16/10] flex-col justify-between bg-primary-container p-6 text-on-primary-container md:p-8">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-on-primary-container/85">
                  01 / Studi Konsep
                </p>
                <p className="max-w-md font-serif text-4xl font-medium leading-[1.05] tracking-[-0.02em] md:text-5xl">
                  Portofolio pribadi
                </p>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-primary-container/85">
                  Duta Setyawan / Desain Web
                </p>
              </div>
            </div>
          </article>

          {/* Proyek 2: Cashflow */}
          <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 items-center gap-6 rounded-[3px] bg-[#dce8e0] p-6 sm:grid-cols-[1fr_auto] md:p-8">
                <div>
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#1f4d3d]">
                    Cashflow / Mobile
                  </p>
                  <p className="mt-4 max-w-[220px] font-serif text-3xl font-medium leading-[1.08] tracking-tight text-[#14352a] md:text-4xl">
                    Arus kas dalam satu tampilan.
                  </p>
                  <p className="mt-5 inline-block border-b border-[#1f4d3d]/60 pb-0.5 text-[10px] font-medium text-[#1f4d3d]">
                    Kontrol keuangan
                  </p>
                </div>

                {/* Mockup aplikasi */}
                <div className="w-full max-w-[210px] justify-self-start rounded-[10px] border border-[#c3d6cc] bg-white p-3 sm:justify-self-end">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-bold text-[#14352a]">
                      Cashflow
                    </span>
                    <span className="font-mono text-[6px] uppercase tracking-wider text-[#6d8579]">
                      Oktober 2025
                    </span>
                  </div>

                  <div className="mt-2 rounded-[5px] bg-[#1e4d3b] px-3 py-2.5 text-white">
                    <p className="text-[7px] text-white/70">Arus kas bersih</p>
                    <p className="mt-0.5 font-serif text-xl font-medium leading-none">
                      Rp1.250.000
                    </p>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <div className="rounded-[4px] bg-[#e7f0ea] px-2 py-1.5">
                      <p className="text-[6px] text-[#6d8579]">Pemasukan</p>
                      <p className="mt-0.5 text-[8px] font-bold text-[#14352a]">
                        Rp900.000
                      </p>
                    </div>
                    <div className="rounded-[4px] bg-[#e7f0ea] px-2 py-1.5">
                      <p className="text-[6px] text-[#6d8579]">Pengeluaran</p>
                      <p className="mt-0.5 text-[8px] font-bold text-[#14352a]">
                        Rp320.000
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <p className="text-[7px] font-semibold text-[#14352a]">
                      Transaksi terbaru
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[7px]">
                      <span className="text-[#43594d]">Belanja harian</span>
                      <span className="font-semibold text-[#14352a]">
                        -Rp45.000
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary-container">
                Aplikasi Mobile
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-on-surface md:text-4xl">
                Cashflow
              </h3>
              <p className="mt-4 max-w-md text-sm leading-6 text-on-surface-variant md:text-[15px]">
                Aplikasi pencatatan arus kas pribadi yang dibuat dengan Flutter
                dan Dart untuk membantu melihat pemasukan dan pengeluaran dalam
                satu tempat.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cashflowTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-surface-container px-3 py-1 text-[10px] font-semibold text-primary-container"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
