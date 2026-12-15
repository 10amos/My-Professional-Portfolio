import { Mail, Phone } from "lucide-react";

export function Contact() {
  return <section className="contact-section" id="contact"><div className="shell contact-layout">
    <div className="contact-intro"><p className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</p><h2>Let&apos;s<br /><span>connect.</span></h2></div>
    <div className="contact-details">
      <a className="contact-detail" href="mailto:amosiqout818@gmail.com"><Mail size={20} aria-hidden="true" /><span>amosiqout818@gmail.com</span></a>
      <a className="contact-detail" href="tel:+2349059016513"><Phone size={20} aria-hidden="true" /><span>+2349059016513</span></a>
      <a className="contact-detail" href="tel:+2348163951582"><Phone size={20} aria-hidden="true" /><span>+2348163951582</span></a>
    </div>
  </div></section>;
}
