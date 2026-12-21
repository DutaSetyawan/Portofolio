import Image from "next/image";
import portrait from "@/public/portrait.jpg";

const actions = [
  { label: "Lihat proyek", href: "#proyek", primary: true },
  { label: "Keahlian", href: "#keahlian", primary: false },
  { label: "Kontak", href: "#kontak", primary: false },
];

export default function Hero() {
  return (
    <section id="tentang" className="bg-[#040303] text-white">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-14 pt-12 md:grid-cols-[minmax(0,722px)_minmax(0,427px)] md:justify-between md:gap-10 md:px-[90px] md:pb-[70px] md:pt-[60px]">
        <div className="md:pl-0">
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-white md:text-[64px]">
            Duta Setyawan
          </h1>

          <p className="mt-6 max-w-[613px] text-base font-semibold leading-[1.45] text-[#8b8b8b] md:mt-9 md:text-[24px]">
            Computer Science student at FMIPA UNJ. Focused on UI/UX design and
            front-end development, with room to handle other software tasks as
            needed.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-[50px] md:gap-[12px]">
            {actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={
                  action.primary
                    ? "inline-flex h-11 w-[160px] items-center justify-center rounded-[26px] bg-white text-sm font-semibold text-[#111111] transition-colors duration-150 hover:bg-[#f1efec] md:h-[52px] md:w-[180px] md:text-[17px]"
                    : "inline-flex h-11 w-[160px] items-center justify-center rounded-[26px] border border-[#756b6b] text-sm font-semibold text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/10 md:h-[52px] md:w-[180px] md:text-[17px]"
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[340px] md:mx-0 md:max-w-[427px]">
          <div className="aspect-[427/461] overflow-hidden bg-[#2a2727]/40 outline outline-1 outline-[#c0c0c0]">
            <Image
              src={portrait}
              alt="Foto Duta Setyawan"
              placeholder="blur"
              sizes="(min-width: 768px) 427px, 340px"
              className="h-full w-full object-cover"
            />
          </div>

          <figcaption className="flex h-[27px] items-center gap-1 border border-t-0 border-[#c0c0c0] bg-[#131212] pl-1 pr-2">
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

      <div
        aria-hidden
        className="h-[90px] w-full bg-[linear-gradient(180deg,#000000_0%,#787878_25%,#b7b7b7_38%,#dfdbd4_50%,#faf8f5_100%)] md:h-[143px]"
      />
    </section>
  );
}
