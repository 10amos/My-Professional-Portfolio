"use client";

import type { FormEvent } from "react";

export function InquiryForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio inquiry: ${data.get("scope")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nOrganization: ${data.get("organization") || "Not provided"}\n\n${data.get("message")}`;
    window.location.href = `mailto:amosiqout818@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return <form className="inquiry-form" onSubmit={submit}><div className="form-heading"><h2>Project &amp; role inquiry</h2><p>Share your timeline, technical stack, or enterprise requirements.</p></div><div className="form-pair"><label>Your name<input name="name" required autoComplete="name" placeholder="Your name" /></label><label>Work email<input name="email" type="email" required autoComplete="email" placeholder="name@company.com" /></label></div><label>Organization (optional)<input name="organization" autoComplete="organization" placeholder="Company or partner name" /></label><label>Engagement scope<select name="scope"><option>Enterprise IT &amp; Channel Partnerships</option><option>Full-Stack Web Engineering</option><option>Technical Presales &amp; Advisory</option></select></label><label>Project or role brief<textarea name="message" rows={5} required placeholder="Share your timeline, infrastructure or product goals..." /></label><div className="form-submit"><p>Opens a draft in your email app.</p><button className="button primary" type="submit">Compose inquiry</button></div></form>;
}
