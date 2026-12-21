"use client";

import { useState, type FormEvent } from "react";

const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#beb0b6] md:text-[14px]";

const fieldClass =
  "w-full rounded-none border border-stage-outline bg-stage px-4 text-[17px] font-semibold text-white placeholder:font-semibold placeholder:text-[#9c8f97] transition-colors duration-150 focus:border-white/50 focus:outline-none";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();

    const subject = encodeURIComponent(
      `Project inquiry from ${name || "portfolio visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${brief}`,
    );

    window.location.href = `mailto:dutasetyawan1203@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-x-[22px] gap-y-[26px] sm:grid-cols-2"
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
          className={`${fieldClass} h-12`}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={`${fieldClass} h-12`}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="brief" className={labelClass}>
          Role or Project Brief
        </label>
        <textarea
          id="brief"
          name="brief"
          required
          rows={4}
          placeholder="Tell me about the role or project..."
          className={`${fieldClass} min-h-[104px] resize-y py-3`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-[3px] bg-primary px-[26px] py-[15px] text-[15px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#540113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Send Message
        </button>
        {sent && (
          <p role="status" className="text-xs text-[#beb0b6]">
            Email client terbuka. Kalau tidak terbuka, kirim langsung ke
            dutasetyawan1203@gmail.com.
          </p>
        )}
      </div>
    </form>
  );
}
