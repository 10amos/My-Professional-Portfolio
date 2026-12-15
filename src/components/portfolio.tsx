"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, CloudCog, Code2, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { projects, type Project, type ProjectCategory } from "@/lib/projects";

type Filter = "All" | ProjectCategory;

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
    <div><p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p><h2>{title}</h2></div>
    {copy && <p className="section-copy">{copy}</p>}
  </div>;
}

function ProjectArt({ project }: { project: Project }) {
  return <div className={`project-art art-${project.theme}`} aria-hidden="true">
    <div className="art-grid" />
    <span className="art-top-label">{project.label}</span>
    <div className={`art-composition composition-${project.theme}`}>
      {project.theme === "blue" ? <>
        <div className="mock-sidebar"><span className="mock-logo">V.</span><i /><i /><i /><i /></div>
        <div className="mock-content"><div className="mock-top"><span>Overview</span><span>···</span></div><div className="mock-greeting">Your properties,<br /><b>all in one place.</b></div><div className="mock-stats"><i /><i /><i /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div></div>
        <div className="mock-phone"><div className="phone-notch" /><span>V.</span><div className="phone-block" /><i /><i /><i /></div>
      </> : project.theme === "orange" ? <>
        <div className="stock-card"><div className="stock-head"><span>◈ &nbsp; STOCKROOM</span><span>•••</span></div><p>Inventory overview</p><div className="stock-number">— <small>ITEMS TRACKED</small></div><div className="stock-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="stock-line" /><div className="stock-line short" /></div>
      </> : project.theme === "purple" ? <>
        <div className="glow-card"><span>G&amp;L GLOW</span><div className="glow-orb" /><p>Beauty, without<br />borders.</p><i>DISCOVER THE COLLECTION ↗</i></div>
      </> : project.theme === "green" ? <>
        <div className="tech-card"><span>✳ &nbsp; TECH SQUARE</span><p>Technology<br />that moves<br /><em>business forward.</em></p><i>EXPLORE SOLUTIONS ↗</i></div>
      </> : project.theme === "cinema" ? <>
        <div className="cinema-card"><span>QUEENPEARL PRODUCTION</span><div className="cinema-mark">✦</div><p>Queenpearl<br /><em>Production.</em></p><small>FILM / PRODUCTION</small></div>
      </> : <>
        <div className="joy-card"><span>✳ &nbsp; JOY GLOBAL</span><p>Small steps.<br /><em>Shared progress.</em></p><div className="joy-progress"><i /></div><small>BUILDING BETTER, TOGETHER</small></div>
      </>}
    </div>
    <span className="art-index">AS / {project.number}</span>
  </div>;
}

export function Hero({ hasResume }: { hasResume: boolean }) {
  return <section className="hero shell" id="about">
    <div className="hero-copy">
      <div className="availability"><span /> AVAILABLE FOR OPPORTUNITIES</div>
      <p className="hero-intro">HELLO, I&apos;M AMOS SUNDAY <span>✳</span></p>
      <h1>Building what&apos;s<br /><span>next,</span> together<span className="period">.</span></h1>
      <p className="hero-description">I bring software and infrastructure together to build digital experiences that work beautifully—and businesses can rely on.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
        {hasResume ? <a className="button button-outline" href="/resume">Download résumé <ArrowDownToLine size={17} /></a> : <a className="button button-outline" href="#contact">Get in touch <ArrowUpRight size={17} /></a>}
      </div>
      <div className="hero-footnote"><span>01 — {String(projects.length).padStart(2, "0")}</span><span className="hero-footnote-line" /><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
    </div>
    <div className="hero-portrait-frame">
      <Image src="/amos-sunday.jpeg" alt="Portrait of Amos Sunday" fill priority sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 900px) 45vw, 520px" className="hero-portrait" />
    </div>
  </section>;
}

export function Capabilities() {
  const items = [
    { icon: <Code2 size={21} />, num: "01", title: "Product engineering", text: "Thoughtful, end-to-end web and mobile products made for real people and real problems.", tags: "WEB APPS / SAAS / MOBILE" },
    { icon: <ShieldCheck size={21} />, num: "02", title: "Enterprise infrastructure", text: "Secure, resilient technology foundations that help organizations move with confidence.", tags: "CLOUD / NETWORKING / SECURITY" },
    { icon: <Layers3 size={21} />, num: "03", title: "Solutions architecture", text: "Connecting business goals to the right technology, from the first conversation to delivery.", tags: "STRATEGY / SYSTEMS / DELIVERY" },
  ];
  return <section className="capabilities section" aria-labelledby="capabilities-title">
    <div className="shell">
      <div className="capabilities-top"><div><p className="eyebrow"><span className="eyebrow-line" /> WHAT I DO</p><h2 id="capabilities-title">A wider lens.<br /><span>A better solution.</span></h2></div><p>Good technology doesn&apos;t happen in a vacuum. I work across disciplines to connect the dots.</p></div>
      <div className="cap-grid">{items.map((item) => <article className="cap-card" key={item.num}>
        <div className="cap-top"><span className="cap-icon">{item.icon}</span><span>{item.num} / 03</span></div>
        <h3>{item.title}</h3><p>{item.text}</p><div className="cap-tags">{item.tags}</div>
      </article>)}</div>
    </div>
  </section>;
}

export function WorkAndExpertise() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", "SaaS & Web Apps", "Enterprise IT", "Creative & Media"];
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  return <>
    <section className="section projects-section" id="projects">
      <div className="shell">
        <SectionHeading eyebrow="SELECTED WORK" title="Ideas, made real." copy="A selection of projects where considered design meets practical engineering." />
        <div className="project-toolbar"><div className="filter-list" aria-label="Filter projects and expertise">
          {filters.map((item) => <button key={item} type="button" className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === "All" ? "All work" : item}</button>)}
        </div><span className="work-count">SHOWING {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
        <div className="project-grid">{visible.map((project) => <article className="project-card" key={project.slug}>
          <Link href={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.name} case study`}><ProjectArt project={project} /></Link>
          <div className="project-info"><div><p className="project-label">{project.label}</p><h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3></div><Link className="project-arrow" href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}><ArrowUpRight size={19} /></Link></div>
          <p className="project-description">{project.description}</p>
          <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>)}</div>
        <div className="projects-end"><span>MORE THAN A PORTFOLIO. A WAY OF THINKING.</span><span>✳</span></div>
      </div>
    </section>
    <section className="section expertise-section" id="expertise">
      <div className="shell">
        <SectionHeading eyebrow="THE TOOLKIT" title="The right tools for the job." copy="A cross-disciplinary toolkit for building useful products and stronger technology foundations." />
        <div className="expertise-grid">
          {(filter !== "Enterprise IT") && <article className="expertise-card"><div className="expertise-title"><span><Braces size={20} /></span><div><small>01 / BUILD</small><h3>Software engineering</h3></div></div><p>Modern tools for maintainable, scalable digital products.</p><div className="skill-tags">{["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "Docker"].map((item) => <span key={item}>{item}</span>)}</div></article>}
          {(filter !== "SaaS & Web Apps") && <article className="expertise-card"><div className="expertise-title"><span><CloudCog size={20} /></span><div><small>02 / ENABLE</small><h3>Enterprise &amp; cloud</h3></div></div><p>Technology ecosystems spanning infrastructure, operations, and security.</p><div className="skill-tags">{["Palo Alto Networks", "Cisco", "Trend Micro", "Zebra Technologies", "Microsoft Defender", "Microsoft Sentinel"].map((item) => <span key={item}>{item}</span>)}</div></article>}
        </div>
        <p className="expertise-note"><Sparkles size={14} /> EXPERIENCE ACROSS PLATFORMS, WITH A FOCUS ON THE OUTCOME.</p>
      </div>
    </section>
  </>;
}

export function Experience() {
  return <section className="section experience-section" id="experience"><div className="shell experience-layout">
    <div><p className="eyebrow"><span className="eyebrow-line" /> THE JOURNEY</p><h2>Experience that<br /><span>connects the dots.</span></h2><p className="experience-copy">Technology is most powerful when it serves a bigger purpose. My work sits at the intersection of technical depth, practical delivery, and business understanding.</p><a className="text-link" href="#contact">Let&apos;s work together <ArrowUpRight size={16} /></a></div>
    <div className="experience-list"><div className="experience-item"><span className="exp-number">01</span><div><small>SOFTWARE &amp; PRODUCT</small><h3>From concept to customer</h3><p>Creating intuitive applications, connecting the frontend experience to the systems behind it.</p></div><ArrowUpRight size={17} /></div>
      <div className="experience-item"><span className="exp-number">02</span><div><small>ENTERPRISE TECHNOLOGY</small><h3>Building dependable foundations</h3><p>Bringing infrastructure, cloud, networking, and security into the same conversation.</p></div><ArrowUpRight size={17} /></div>
      <div className="experience-item"><span className="exp-number">03</span><div><small>TECHNICAL PARTNERSHIP</small><h3>Turning challenges into clarity</h3><p>Translating complex requirements into clear, actionable technology solutions.</p></div><ArrowUpRight size={17} /></div></div>
  </div></section>;
}
