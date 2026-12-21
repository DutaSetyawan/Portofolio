export default function Education() {
  return (
    <section
      id="pendidikan"
      className="border-b border-outline-variant bg-surface-low"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-14 md:px-[90px] md:pb-[102px] md:pt-[14px]">
        <p className="text-base font-light leading-[1.3] text-primary md:text-[20px]">
          01 / Education
        </p>
        <h2 className="mt-[6px] font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[clamp(32px,2.22vw,44px)]">
          PENDIDIKAN
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 md:mt-[40px] md:grid-cols-[minmax(0,536fr)_1px_minmax(0,472fr)] md:items-stretch md:gap-x-[clamp(48px,7vw,100px)]">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-xl font-semibold text-on-surface md:text-[24px]">
                UNJ
              </h3>
              <span className="text-sm font-light text-on-surface-variant md:text-[17px]">
                2024 - Sekarang
              </span>
            </div>
            <p className="mt-4 text-base font-light leading-[1.3] text-on-surface-variant md:text-[19px] md:leading-[23px]">
              Studying Computer Science at the Faculty of Mathematics and
              Natural Sciences, Universitas Negeri Jakarta. Currently in my
              fifth semester, building small functional apps like a personal
              cashflow tracker.
            </p>
          </div>

          <div aria-hidden className="hidden bg-[#111111]/70 md:block" />

          <div>
            <h3 className="font-serif text-lg font-semibold text-on-surface md:text-[24px]">
              RINGKASAN AKADEMIK
            </h3>
            <p className="mt-4 text-base font-light leading-[1.3] text-on-surface-variant md:mt-6 md:text-[19px] md:leading-[23px]">
              I am currently in my third year of Computer Science at Universitas
              Negeri Jakarta, expecting to graduate in 2028. My coursework
              started with calculus, discrete mathematics, and core programming
              before moving into web development, software engineering, computer
              networks, and IT security.
              <br />
              My technical background began in vocational high school, where I
              majored in Electrical Engineering. Moving into university shifted
              my focus from electrical and hardware fundamentals toward software
              development and interface design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
