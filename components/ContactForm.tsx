"use client";

import { useState } from "react";
import { site, services } from "@/lib/site";
import { Icon } from "./Icon";

/**
 * Zero-backend contact form.
 *  - If NEXT_PUBLIC_FORM_ENDPOINT is set (Formspree / Web3Forms / etc.),
 *    the form POSTs there and shows a success state.
 *  - Otherwise it falls back to opening the visitor's email client (mailto),
 *    so the form is functional the moment you deploy.
 */
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const inputBase =
  "w-full rounded-xl border border-forest/15 bg-paper px-4 py-3 text-ink placeholder:text-stone/50 transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if (!endpoint) {
      const subject = encodeURIComponent(`Consult request — ${data.name || "New inquiry"}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "—"}\nInterested in: ${data.topic}\nPreferred contact: ${data.preferred || "—"}\n\n${data.message}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-forest p-10 text-center text-sand">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sand/15">
          <Icon name="check" className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 font-display text-2xl">Thank you for reaching out.</h3>
        <p className="mx-auto mt-3 max-w-md text-sand/75">
          {endpoint
            ? "Your message is on its way. I'll get back to you within one to two business days."
            : "Your email app should be open with your message ready to send. If not, email me directly at " + site.email + "."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-forest">Name</label>
          <input id="name" name="name" required autoComplete="name" className={inputBase} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-forest">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputBase} placeholder="you@email.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-forest">Phone <span className="text-stone/60">(optional)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputBase} placeholder="(000) 000-0000" />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-forest">What brings you in?</label>
          <select id="topic" name="topic" className={inputBase} defaultValue="">
            <option value="" disabled>Select an area</option>
            {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
            <option value="Not sure yet">Not sure yet</option>
            <option value="Something else">Something else</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-forest">Message</label>
        <textarea id="message" name="message" required rows={5} className={inputBase} placeholder="Share a little about what's going on and what you're looking for. As much or as little as you like." />
      </div>
      <fieldset>
        <legend className="mb-1.5 block text-sm font-medium text-forest">Preferred way to reach you</legend>
        <div className="flex flex-wrap gap-4 text-sm text-stone">
          {["Email", "Phone call", "Text"].map((opt) => (
            <label key={opt} className="inline-flex items-center gap-2">
              <input type="radio" name="preferred" value={opt} className="accent-forest" defaultChecked={opt === "Email"} />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      {status === "error" && (
        <p className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-600">
          Something went wrong sending your message. Please email me directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:bg-forest-600 hover:shadow-md disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : <>Send message <Icon name="arrow" className="h-4 w-4" /></>}
      </button>
      <p className="text-xs leading-relaxed text-stone/70">
        This form is for general inquiries and scheduling only — please don&apos;t share sensitive
        clinical details or anything you consider an emergency. If you&apos;re in crisis, call or
        text 988.
      </p>
    </form>
  );
}
