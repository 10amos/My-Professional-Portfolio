"use client";

import { useState, type FormEvent } from "react";
import { inquiryScopes } from "@/lib/inquiry";

export function InquiryForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!response.ok) {
        setStatus({ type: "error", message: response.status === 400 ? "Please check your inquiry and try again." : "Your inquiry could not be sent. Please try again or email directly." });
        return;
      }
      form.reset();
      setStatus({ type: "success", message: "Your inquiry has been sent. Thank you for getting in touch." });
    } catch {
      setStatus({ type: "error", message: "Could not connect. Please try again or email directly." });
    } finally {
      setSending(false);
    }
  }

  return <form className="inquiry-form" onSubmit={submit}><div className="form-heading"><h2>Project &amp; role inquiry</h2><p>Share your timeline, technical stack, or enterprise requirements.</p></div><div className="form-pair"><label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" /></label><label>Work email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@company.com" /></label></div><label>Organization (optional)<input name="organization" maxLength={150} autoComplete="organization" placeholder="Company or partner name" /></label><label>Engagement scope<select name="scope">{inquiryScopes.map((scope) => <option key={scope}>{scope}</option>)}</select></label><label>Project or role brief<textarea name="message" rows={5} required maxLength={5000} placeholder="Share your timeline, infrastructure or product goals..." /></label><div className="form-submit"><p className={status?.type === "error" ? "form-error" : "form-status"} role="status" aria-live="polite">{status?.message}</p><button className="button primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send inquiry"}</button></div></form>;
}
