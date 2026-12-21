import ContactForm from "@/components/contact-form";

export default function Contact() {
  return (
    <section id="kontak" className="bg-stage text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-8 pt-16 md:px-[90px] md:pb-0 md:pt-[86px]">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,578px)_minmax(0,626px)] md:justify-between md:gap-10">
          <div>
            <p className="text-sm font-semibold uppercase leading-[1.3] tracking-[0.11em] text-[#beb0b6] md:text-[15px]">
              04 / Contact
            </p>
            <h2 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] text-white md:text-[82px] md:leading-[86px]">
              Get in
              <br />
              touch
            </h2>
            <p className="mt-5 max-w-[540px] text-base font-light leading-[1.45] text-[#beb0b6] md:text-[22px]">
              Terbuka untuk peluang freelance dan magang.
            </p>

            <div className="mt-5 md:mt-[22px]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#beb0b6] md:text-[14px]">
                Direct Email
              </p>
              <a
                href="mailto:dutasetyawan1203@gmail.com"
                className="mt-2 inline-block break-all font-serif text-xl font-semibold text-white underline-offset-4 transition-colors duration-150 hover:underline md:text-[30px]"
              >
                dutasetyawan1203@gmail.com
              </a>
            </div>
          </div>

          <div className="border border-stage-outline bg-stage-container p-5 md:px-[36px] md:pb-[68px] md:pt-[34px]">
            <ContactForm />
          </div>
        </div>

        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-stage-outline pb-2 pt-5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#beb0b6] sm:flex-row md:mt-0 md:pb-[60px] md:pt-[44px] md:text-[13px]">
          <p>© 2025 Duta Setyawan — Ilmu Komputer UNJ. All rights reserved.</p>
          <div className="flex gap-[30px]">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
