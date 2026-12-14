"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/de";

type State = "idle" | "sending" | "success" | "error" | "invalid" | "unavailable";

export function ContactForm({ t, privacyHref }: { t: Dictionary["contact"]["form"]; privacyHref?: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.name?.trim() || !/^\S+@\S+\.\S+$/.test(data.email ?? "") || !data.message?.trim()) {
      setState("invalid");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setState("success");
      } else setState(res.status === 503 || res.status === 404 ? "unavailable" : "error");
    } catch {
      setState("unavailable");
    }
  }

  const status =
    state === "success" ? t.success
    : state === "error" ? t.error
    : state === "invalid" ? t.invalid
    : state === "unavailable" ? t.unavailable
    : "";

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>{t.name}</span>
        <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label className="field">
        <span>{t.email}</span>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label className="field">
        <span>{t.message}</span>
        <textarea id="contact-message" name="message" rows={5} required maxLength={4000} />
      </label>
      {/* Honeypot against spam bots: hidden from people and screen readers */}
      <div className="hp" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="contact-form__privacy">
        {t.privacy} {privacyHref ? <a href={privacyHref}>{t.privacyLink}</a> : null}
      </p>
      <div className="contact-form__actions">
        <button type="submit" className="button" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.submit}
        </button>
        <p className="contact-form__status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}
