const portfolioTags = ["Figma", "UI/UX", "Desain web"];
const cashflowTags = ["Flutter", "Dart"];

const tagClass =
  "rounded-full bg-surface-low px-[18px] py-[9px] text-[14px] font-semibold text-primary";

export default function Projects() {
  return (
    <section id="proyek" className="bg-surface">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-[90px] md:pb-[150px] md:pt-[72px]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-base font-light leading-[1.3] text-primary md:text-[20px]">
              03 / Project
            </p>
            <h2 className="mt-[10px] font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[clamp(32px,2.22vw,44px)]">
              Proyek
            </h2>
          </div>
          <a
            href="#proyek"
            className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-primary px-5 py-[10px] text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#540113] md:text-[16px]"
          >
            Lihat semua proyek
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-10 md:mt-[46px] md:gap-[82px]">
          {/* Proyek 1: Portofolio pribadi */}
          <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,550fr)_minmax(0,654fr)] md:gap-x-[56px]">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.02em] text-primary md:text-[15px]">
                Konsep Desain Web
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[38px]">
                Portofolio pribadi
              </h3>
              <p className="mt-3 max-w-[505px] text-base font-light leading-[1.3] text-on-surface-variant md:text-[21px] md:leading-[25.5px]">
                Desain situs satu halaman untuk memperkenalkan latar pendidikan,
                keahlian, dan karya dalam satu alur yang mudah dipindai.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {portfolioTags.map((tag) => (
                  <li key={tag} className={tagClass}>
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-h-[280px] flex-col justify-between bg-primary p-6 text-white md:aspect-[654/340] md:min-h-0 md:h-auto md:p-[36px]">
              <p className="text-[13px] font-semibold uppercase tracking-[0.04em] md:text-[15px]">
                01 / Studi Konsep
              </p>
              <p className="max-w-[558px] font-serif text-4xl font-semibold leading-[1.02] md:text-[clamp(65px,4.5vw,88px)]">
                Portofolio
                <br />
                pribadi
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.04em] md:text-[14px]">
                Duta Setyawan / Desain Web
              </p>
            </div>
          </article>

          {/* Proyek 2: Cashflow */}
          <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,654fr)_minmax(0,550fr)] md:gap-x-[56px]">
            <div className="flex min-h-[280px] flex-col items-center justify-between gap-6 bg-[#dfeee6] px-6 py-6 sm:flex-row md:aspect-[654/340] md:min-h-0 md:h-auto md:px-[28px] md:py-[20px]">
              <div className="w-full max-w-[248px]">
                <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#124936]">
                  Cashflow / Mobile
                </p>
                <p className="mt-3 font-serif text-3xl font-semibold leading-[1.05] text-[#0f3b2e] md:text-[clamp(44px,3.05vw,58px)]">
                  Arus kas
                  <br />
                  dalam satu
                  <br />
                  tampilan.
                </p>
                <p className="mt-4 text-[13px] font-semibold text-[#124936]">
                  Ilustrasi antarmuka
                </p>
              </div>

              {/* Mockup aplikasi */}
              <div className="w-full max-w-[292px] shrink-0 rounded-[18px] border border-[#d9e6de] bg-white px-3.5 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[17px] font-semibold text-[#0f3b2e]">
                    Cashflow
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#124936]">
                    Contoh Data
                  </span>
                </div>

                <div className="mt-2.5 rounded-[10px] bg-[#124936] px-[13px] py-2.5 text-white">
                  <p className="text-xs font-semibold">Arus kas bersih</p>
                  <p className="mt-0.5 font-serif text-2xl font-semibold leading-none md:text-[29px]">
                    Rp1.250.000
                  </p>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <div className="rounded-[7px] bg-[#dfeee6] px-2 py-1.5">
                    <p className="text-[11px] font-semibold text-[#124936]">
                      Pemasukan
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#0f3b2e]">
                      Rp2.000.000
                    </p>
                  </div>
                  <div className="rounded-[7px] bg-[#dfeee6] px-2 py-1.5">
                    <p className="text-[11px] font-semibold text-[#124936]">
                      Pengeluaran
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#0f3b2e]">
                      Rp750.000
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-[13px] font-semibold text-[#0f3b2e]">
                    Transaksi terbaru
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#124936]">
                      Belanja harian
                    </span>
                    <span className="text-xs font-semibold text-[#0f3b2e]">
                      −Rp85.000
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.02em] text-primary md:text-[15px]">
                Aplikasi Mobile
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[38px]">
                Cashflow
              </h3>
              <p className="mt-3 max-w-[490px] text-base font-light leading-[1.3] text-on-surface-variant md:text-[21px] md:leading-[25.5px]">
                Aplikasi pencatatan arus kas pribadi yang dibuat dengan Flutter
                dan Dart untuk membantu melihat pemasukan dan pengeluaran dalam
                satu tempat.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cashflowTags.map((tag) => (
                  <li key={tag} className={tagClass}>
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
