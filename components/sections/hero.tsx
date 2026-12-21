import Image from "next/image";
import portrait from "@/public/portrait.jpg";

const actions = [
  {
    label: "Lihat proyek",
    href: "#proyek",
    primary: true,
  },
  {
    label: "Keahlian",
    href: "#keahlian",
    primary: false,
  },
  {
    label: "Kontak",
    href: "#kontak",
    primary: false,
  },
];

export default function Hero() {
  return (
    <section id="tentang" className="relative bg-stage text-on-stage">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-6 pb-20 pt-14 md:grid-cols-12 md:gap-10 md:px-12 md:pb-28 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-on-stage sm:text-6xl lg:text-[88px]">
            Duta Setyawan
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed tracking-[0.1px] text-on-stage-variant md:mt-8 md:text-lg md:leading-8">
            Computer Science student at FMIPA UNJ. Focused on UI/UX design and
            front-end development, with room to handle other software tasks as
            needed.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
            {actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={
                  action.primary
                    ? "inline-flex h-10 items-center justify-center rounded-full bg-on-stage px-6 text-[12px] font-semibold tracking-[0.02em] text-stage transition-colors duration-150 hover:bg-white"
                    : "inline-flex h-10 items-center justify-center rounded-full border border-white/25 px-6 text-[12px] font-semibold tracking-[0.02em] text-on-stage transition-colors duration-150 hover:border-white/60 hover:bg-white/10"
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <figure className="relative mx-auto w-full max-w-[300px] md:ml-auto md:mr-0 md:max-w-[360px]">
            <div className="overflow-hidden rounded-[4px] border border-white/20 bg-stage-container">
              <Image
                src={portrait}
                alt="Foto Duta Setyawan"
                placeholder="blur"
                sizes="(min-width: 768px) 360px, 300px"
                className="h-auto w-full object-cover"
              />
            </div>

            <figcaption className="absolute bottom-0 left-0 flex items-center gap-2 border-r border-t border-white/15 bg-stage/95 px-3 py-2">
              <span
                aria-hidden
                className="size-1.5 rounded-[1px] bg-[#3fb950]"
              />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-on-stage md:text-[10px]">
                Open For Freelance &amp; Internship Opportunity
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div
        aria-hidden
        className="h-16 w-full bg-[linear-gradient(180deg,#0d0b0d_0%,#2b2529_22%,#a9a3a0_68%,#faf8f5_100%)] md:h-24"
      />
    </section>
  );
}
