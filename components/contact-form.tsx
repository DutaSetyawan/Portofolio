"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n";

type FormErrors = {
  name?: "name";
  email?: "emailRequired" | "emailInvalid";
  brief?: "brief";
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const labelClass =
  "mb-2 block font-mono text-xs font-medium uppercase tracking-[0.1em] text-on-stage-variant md:text-[13px]";

const fieldBaseClass =
  "w-full rounded-lg border bg-stage px-3.5 text-base font-normal text-on-stage placeholder:font-normal placeholder:text-on-stage-muted transition-colors duration-150 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ContactForm() {
  const { t } = useLanguage();
  const f = t.contact.form;

  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);

  function clearError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "name";
    if (!email) {
      nextErrors.email = "emailRequired";
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "emailInvalid";
    }
    if (!brief) nextErrors.brief = "brief";

    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.brief) {
        briefRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const subject = encodeURIComponent(`${f.subjectPrefix} ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${brief}`,
    );

    window.location.href = `mailto:dutasetyawan1203@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2"
    >
      <p className="text-xs text-on-stage-muted sm:col-span-2">
        {f.requiredHint}
      </p>

      <div>
        <label htmlFor="name" className={labelClass}>
          {f.name}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder={f.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={() => clearError("name")}
          className={`${fieldBaseClass} h-12 ${errors.name ? "border-error" : "border-stage-outline"}`}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 text-xs font-medium text-error">
            {f.errors[errors.name]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {f.email}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={f.emailPlaceholder}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          onChange={() => clearError("email")}
          className={`${fieldBaseClass} h-12 ${errors.email ? "border-error" : "border-stage-outline"}`}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 text-xs font-medium text-error">
            {f.errors[errors.email]}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="brief" className={labelClass}>
          {f.brief}{" "}
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        </label>
        <textarea
          ref={briefRef}
          id="brief"
          name="brief"
          required
          rows={4}
          placeholder={f.briefPlaceholder}
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? "brief-error" : undefined}
          onChange={() => clearError("brief")}
          className={`${fieldBaseClass} min-h-[116px] resize-y py-3 ${errors.brief ? "border-error" : "border-stage-outline"}`}
        />
        {errors.brief && (
          <p id="brief-error" role="alert" className="mt-1.5 text-xs font-medium text-error">
            {f.errors[errors.brief]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold uppercase tracking-[0.06em] text-on-accent transition-colors duration-150 hover:bg-accent-hover"
          >
            {f.submit}
          </button>
          <p className="text-xs text-on-stage-muted">{f.mailtoHint}</p>
        </div>

        {sent && (
          <p role="status" className="text-sm font-medium text-status">
            {f.sent}
          </p>
        )}
      </div>
    </form>
  );
}
