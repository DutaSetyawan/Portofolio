export default function Education() {
  return (
    <section id="pendidikan" className="bg-surface-low">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-12 md:py-28">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary-container">
          01 / Education
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium uppercase tracking-tight text-on-surface md:text-[40px] md:leading-[46px]">
          Pendidikan
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-2 md:gap-0">
          <div className="md:pr-10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-xl font-semibold text-on-surface md:text-2xl">
                UNJ
              </h3>
              <span className="font-mono text-[11px] tracking-[0.12em] text-on-surface-variant tabular-nums">
                2024 – Sekarang
              </span>
            </div>
            <p className="mt-4 max-w-lg text-sm leading-6 text-on-surface-variant md:text-[15px]">
              Studying Computer Science at the Faculty of Mathematics and
              Natural Sciences, Universitas Negeri Jakarta. Currently in my
              fifth semester, building small functional apps like a personal
              cashflow tracker.
            </p>
          </div>

          <div className="md:border-l md:border-outline-variant md:pl-10">
            <h3 className="font-serif text-base font-semibold uppercase tracking-[0.02em] text-on-surface md:text-lg">
              Ringkasan Akademik
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-on-surface-variant md:text-[15px]">
              I am currently in my third year of Computer Science at Universitas
              Negeri Jakarta, expecting to graduate in 2028. My coursework
              started with calculus, discrete mathematics, and core programming
              before moving into web development, software engineering, computer
              networks, and IT security. My technical background began in
              vocational high school, where I majored in Electrical Engineering.
              Moving into university shifted my focus from electrical and
              hardware fundamentals toward software development and interface
              design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
