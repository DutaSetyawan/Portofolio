import ContactForm from "@/components/contact-form";

export default function Contact() {
  return (
    <section id="kontak" className="bg-stage text-on-stage">
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-8 pt-16 md:px-12 md:pb-10 md:pt-24">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-on-stage-variant">
              04 / Contact
            </p>
            <h2 className="mt-5 font-serif text-5xl font-medium leading-[0.98] tracking-[-0.03em] text-on-stage md:text-[88px]">
              Get in
              <br />
              touch
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-6 text-on-stage-variant md:text-base">
              Terbuka untuk peluang freelance dan magang.
            </p>

            <p className="mt-8 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-stage-variant">
              Direct Email
            </p>
            <a
              href="mailto:dutasetyawan1203@gmail.com"
              className="mt-2 inline-block break-all font-serif text-xl font-semibold tracking-tight text-on-stage underline-offset-4 transition-colors duration-150 hover:text-white hover:underline md:text-2xl"
            >
              dutasetyawan1203@gmail.com
            </a>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-[2px] border border-stage-outline bg-stage-container p-5 md:p-7">
              <ContactForm />
            </div>
          </div>
        </div>

        <footer className="mt-16 flex flex-col justify-between gap-3 border-t border-stage-outline pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-on-stage-variant sm:flex-row md:mt-20 md:text-[10px]">
          <p>© 2025 Duta Setyawan — Ilmu Komputer UNJ. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-on-stage"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-on-stage"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
