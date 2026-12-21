import Image from "next/image";
import portrait from "@/public/portrait.jpg";
import Starfield from "@/components/starfield";

const actions = [
  { label: "Lihat proyek", href: "#proyek", primary: true },
  { label: "Keahlian", href: "#keahlian", primary: false },
  { label: "Kontak", href: "#kontak", primary: false },
];

export default function Hero() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-[#040303] text-white"
    >
      <Starfield count={70} seed={11} />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] items-center px-6 pb-14 pt-28 md:min-h-screen md:px-[90px] md:py-0">
        <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1fr)_clamp(340px,34%,427px)] md:gap-10">
          <div className="md:translate-y-[10px]">
            <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-white md:text-[clamp(64px,4.45vw,96px)]">
              Duta Setyawan
            </h1>

            <p className="mt-6 max-w-[720px] text-base font-semibold leading-[1.35] text-[#8b8b8b] md:mt-[48px] md:text-[28px] md:leading-[35px]">
              Computer Science student at FMIPA UNJ. Focused on UI/UX design and
              front-end development, with room to handle other software tasks as
              needed.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-[76px]">
              {actions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className={
                    action.primary
                      ? "inline-flex h-12 w-[160px] items-center justify-center rounded-[26px] bg-white text-sm font-semibold text-[#111111] transition-colors duration-150 hover:bg-[#f1efec] md:h-[54px] md:w-[180px] md:text-[17px]"
                      : "inline-flex h-12 w-[160px] items-center justify-center rounded-[26px] border border-[#756b6b] text-sm font-semibold text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/10 md:h-[54px] md:w-[180px] md:text-[17px]"
                  }
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[340px] md:mx-0 md:max-w-none">
            <div className="aspect-[427/461] overflow-hidden border border-[#c0c0c0] bg-[#2a2727]/40">
              <Image
                src={portrait}
                alt="Foto Duta Setyawan"
                placeholder="blur"
                sizes="(min-width: 768px) 34vw, 340px"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption className="flex h-[26px] items-center gap-1 border border-t-0 border-[#c0c0c0] bg-[#131212] pl-1 pr-2">
              <span
                aria-hidden
                className="size-[9px] shrink-0 bg-[#00ff26]"
              />
              <span className="overflow-hidden whitespace-nowrap text-[10px] font-semibold text-[#d9d9d9] md:text-[19px]">
                Open For Freelance &amp; Internship Opportunity
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div
        aria-hidden
        className="relative z-10 h-[90px] w-full bg-[linear-gradient(180deg,#000000_0%,#787878_25%,#b7b7b7_38%,#dfdbd4_50%,#faf8f5_100%)] md:h-[126px]"
      />
    </section>
  );
}
