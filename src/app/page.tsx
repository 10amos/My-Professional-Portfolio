import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Home() {
  return <div id="top"><Header /><main id="main">
    <section className="shell landing-hero" id="about">
      <div className="landing-copy">
        <p className="eyebrow">Channel Sales · Account Management · Full-Stack Engineering</p>
        <h1>Enterprise IT architecture &amp; full-stack web delivery.</h1>
        <p className="lead">I&apos;m Amos Sunday, a technology professional with over seven years of experience spanning enterprise IT, account management, and software engineering. I connect business priorities with practical technology solutions, from cybersecurity and cloud infrastructure to full-stack web applications.</p>
        <div className="actions"><Link className="button primary" href="/contact">Start a conversation</Link><Link className="button secondary" href="/work">Explore selected work</Link><a className="button secondary" href="/resume">Download résumé <ArrowDownToLine size={16} /></a></div>
        <div className="hero-stats"><div><span>Experience</span><strong>7+ Years</strong></div><div><span>Base</span><strong>Lagos, Nigeria</strong></div><div><span>Professional credentials</span><strong>Cloud · Networking</strong><Link href="/capabilities#credentials">IBM &amp; NIIT credentials <ArrowRight size={13} /></Link></div></div>
      </div>
      <div className="portrait-wrap"><div className="portrait"><Image src="/amos-sunday.jpeg" alt="Portrait of Amos Sunday" fill priority sizes="(max-width: 800px) 100vw, 450px" /></div></div>
    </section>
    <section className="shell section-rule" id="projects"><div className="two-columns">
      <Link href="/work/security-cloud-modernization" className="editorial-card"><div><p className="eyebrow">Track 01 · Enterprise IT &amp; Channel</p><h2>Security, Cloud &amp; Data Centre Modernization</h2><p>Partnering with enterprise stakeholders and technology vendors to develop resilient infrastructure solutions.</p></div><div className="card-bottom"><span>Infinity Global Technologies</span><strong>Read case study <ArrowRight size={16} /></strong></div></Link>
      <Link href="/projects" className="editorial-card"><div><p className="eyebrow">Track 02 · Full-Stack Web Engineering</p><h2>React, Next.js, Node.js &amp; API Delivery</h2><p>Building responsive digital products and connecting thoughtful interfaces with the systems behind them.</p></div><div className="card-bottom"><span>Selected projects</span><strong>Browse project index <ArrowRight size={16} /></strong></div></Link>
    </div></section>
    <section className="shell directory" id="expertise">{[["Experience", "A career across enterprise IT, operations and software engineering", "/experience"], ["Capabilities", "Technical stack, OEM ecosystem, and certifications", "/capabilities"], ["Contact", "Start a conversation about your next initiative", "/contact"]].map(([title, description, href]) => <Link className="directory-row" id={title.toLowerCase()} href={href} key={href}><span><strong>{title}</strong><small>{description}</small></span><ArrowRight size={18} /></Link>)}</section>
  </main><Footer /></div>;
}
