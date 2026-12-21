"use client";

import { useState, type FormEvent } from "react";

const fieldClass =
  "h-11 w-full rounded-[2px] border border-stage-outline bg-stage px-3.5 text-sm text-on-stage placeholder:text-on-stage-variant/55 transition-colors duration-150 focus:border-white/50 focus:outline-none";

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
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-stage-variant"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-stage-variant"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="brief"
          className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-stage-variant"
        >
          Role or Project Brief
        </label>
        <textarea
          id="brief"
          name="brief"
          required
          rows={4}
          placeholder="Tell me about the role or project..."
          className="w-full resize-y rounded-[2px] border border-stage-outline bg-stage px-3.5 py-3 text-sm text-on-stage placeholder:text-on-stage-variant/55 transition-colors duration-150 focus:border-white/50 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-[2px] bg-primary-container px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-on-primary transition-colors duration-150 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-stage"
        >
          Send Message
        </button>
        {sent && (
          <p role="status" className="text-xs text-on-stage-variant">
            Email client terbuka. Kalau tidak terbuka, kirim langsung ke
            dutasetyawan1203@gmail.com.
          </p>
        )}
      </div>
    </form>
  );
}
