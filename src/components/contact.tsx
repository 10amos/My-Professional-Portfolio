"use client";

import { startTransition, useActionState, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2 } from "lucide-react";
import { sendInquiry } from "@/app/actions";
import { contactSchema, inquiryTypes, type ContactState } from "@/lib/contact";

const initialState: ContactState = { status: "idle", message: "" };

export function Contact({ calendarUrl }: { calendarUrl?: string }) {
  const [state, action, pending] = useActionState(sendInquiry, initialState);
  const [clientError, setClientError] = useState("");
  const [values, setValues] = useState({ name: "", email: "", inquiry: "", message: "" });

  function update(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function validate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = contactSchema.safeParse(Object.fromEntries(formData));
    if (!result.success) {
      setClientError(result.error.issues[0]?.message ?? "Please check your details.");
    } else {
      setClientError("");
      startTransition(() => action(formData));
    }
  }

  return <section className="contact-section" id="contact"><div className="shell contact-layout">
    <div className="contact-intro"><p className="eyebrow"><span className="eyebrow-line" /> HAVE SOMETHING IN MIND?</p><h2>Let&apos;s make<br /><span>it happen.</span></h2><p>Have a project, opportunity, or a complex challenge to talk through? I&apos;d love to hear about it.</p>
      {calendarUrl && <a className="calendar-link" href={calendarUrl} target="_blank" rel="noopener noreferrer"><span><CalendarDays size={19} /></span><div><small>PREFER A CONVERSATION?</small><b>Book a discovery call</b></div><ArrowUpRight size={18} /></a>}
      <div className="contact-decoration">✳</div>
    </div>
    <form action={action} onSubmit={validate} className="contact-form">
      <div className="form-heading"><div><span>START A CONVERSATION</span><h3>Tell me a little about it.</h3></div><ArrowUpRight size={20} /></div>
      {state.status === "success" ? <div className="form-success" role="status"><CheckCircle2 size={24} /><p>{state.message}</p><button type="button" onClick={() => window.location.reload()}>Send another message <ArrowRight size={15} /></button></div> : <>
        <div className="form-row"><label>Your name<input name="name" value={values.name} onChange={update} autoComplete="name" placeholder="Jane Smith" required minLength={2} maxLength={100} /></label><label>Email address<input name="email" value={values.email} onChange={update} type="email" autoComplete="email" placeholder="jane@company.com" required maxLength={254} /></label></div>
        <label>I&apos;m reaching out about<select name="inquiry" value={values.inquiry} onChange={update} required><option value="" disabled>Select an inquiry type</option>{inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
        <label>How can I help?<textarea name="message" value={values.message} onChange={update} rows={4} minLength={20} maxLength={5000} required placeholder="A little about your project or opportunity..." /></label>
        <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {(clientError || state.status === "error") && <p className="form-error" role="alert">{clientError || state.message}</p>}
        <button className="button button-primary submit-button" type="submit" disabled={pending}>{pending ? "Sending..." : "Send message"} <ArrowRight size={17} /></button>
        <p className="form-note">YOUR DETAILS ARE ONLY USED TO RESPOND TO YOUR INQUIRY.</p>
      </>}
    </form>
  </div></section>;
}
