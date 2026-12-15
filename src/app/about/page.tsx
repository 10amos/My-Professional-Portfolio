import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const metadata = {
  title: "About",
  description: "Learn about Amos Sunday's experience in enterprise IT, account management, and software engineering.",
};

export default function AboutPage() {
  return <PageShell>
    <section className="shell about-hero">
      <div className="about-intro">
        <p className="eyebrow">About Amos</p>
        <h1>Connecting technology with what matters.</h1>
        <p className="lead">I&apos;m Amos Sunday, a technology professional based in Lagos, Nigeria. My work brings together enterprise IT, account management, and software engineering to help turn business needs into practical solutions.</p>
        <div className="actions"><Link className="button primary" href="/contact">Start a conversation <ArrowRight size={16} /></Link><a className="button secondary" href="/resume">Download résumé <ArrowDownToLine size={16} /></a></div>
      </div>
      <div className="about-photo"><Image src="/amos-sunday.jpeg" alt="Portrait of Amos Sunday" fill priority sizes="(max-width: 800px) 100vw, 410px" /></div>
    </section>
    <section className="shell about-story section-rule">
      <div><p className="eyebrow">My background</p><h2>Business perspective. Technical understanding.</h2></div>
      <div className="about-story-copy"><p>With more than seven years across technology operations, frontend development, IT management, and enterprise account leadership, I bring a broad perspective to the challenges organizations face.</p><p>I have worked with clients, technology vendors, and technical teams across cybersecurity, infrastructure, and cloud solutions. Alongside that experience, I build web applications with a focus on useful interfaces and dependable delivery.</p><p>My approach is to listen carefully, understand the problem, and connect people with solutions that support their goals.</p><Link className="about-text-link" href="/experience">Explore my experience <ArrowRight size={16} /></Link></div>
    </section>
    <section className="shell section-rule">
      <p className="eyebrow">How I work</p>
      <h2 className="section-title">A cross-disciplinary approach.</h2>
      <div className="about-values">
        <article className="editorial-card"><p className="eyebrow">01 / Understand</p><h3>Start with the problem</h3><p>Bring business objectives, stakeholder needs, and technical requirements into the same conversation.</p></article>
        <article className="editorial-card"><p className="eyebrow">02 / Connect</p><h3>Bring the pieces together</h3><p>Connect people, platforms, and partners to shape a practical path forward.</p></article>
        <article className="editorial-card"><p className="eyebrow">03 / Deliver</p><h3>Focus on useful outcomes</h3><p>Build and support solutions with clarity, reliability, and the people using them in mind.</p></article>
      </div>
    </section>
    <section className="shell callout-wrap"><div className="callout"><div><h2>Let&apos;s build something meaningful.</h2><p>Explore my capabilities or get in touch to discuss your next initiative.</p></div><div className="actions"><Link className="button secondary" href="/capabilities">View capabilities</Link><Link className="button primary" href="/contact">Get in touch</Link></div></div></section>
  </PageShell>;
}
