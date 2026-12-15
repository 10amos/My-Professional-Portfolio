import { ArrowUpRight, Mail } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageShell } from "@/components/page-shell";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return <PageShell><section className="shell contact-page"><div><p className="eyebrow">Contact</p><h1>Start a conversation.</h1><p className="lead">Available for enterprise channel leadership, technical account management, and full-stack web engineering engagements in Lagos or remotely.</p><div className="actions"><a className="button secondary" href="mailto:amosiqout818@gmail.com"><Mail size={17} /> amosiqout818@gmail.com</a><a className="button secondary" href="https://www.linkedin.com/in/amos-sunday-8a907a378/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a><a className="button secondary" href="https://wa.me/2348163951582" target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16} /></a></div><div className="contact-ledger"><div><span>Primary Phone</span><a href="tel:+2349059016513">+234 905 901 6513</a></div><div><span>Alternate Phone</span><a href="tel:+2348163951582">0816 395 1582</a></div><div><span>Location</span><strong>Lagos, Nigeria</strong></div><div><span>References</span><strong>Available upon request</strong></div></div></div><InquiryForm /></section></PageShell>;
}
