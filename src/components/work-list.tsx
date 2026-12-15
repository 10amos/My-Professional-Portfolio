"use client";

import Link from "next/link";
import { ArrowRight, Code2, Network } from "lucide-react";
import { useState } from "react";

const work = [
  { category: "Enterprise IT", label: "Enterprise IT · 2024–2026", title: "Multi-Vendor Security & Cloud Modernization", company: "Infinity Global Technologies (IGT) — Lagos", description: "Consultative discovery and technical proposals across cybersecurity, data centre modernization, and disaster recovery.", tags: "Fortinet · Cisco · Nutanix", href: "/work/security-cloud-modernization" },
  { category: "Full-Stack Web", label: "Full-Stack Web · 2020–2022", title: "Responsive Client Platforms & API Systems", company: "Adamics Consultancy Limited — Lagos", description: "Built reusable interfaces and API integrations for consistent cross-device experiences.", tags: "React · TypeScript · Node.js" },
  { category: "Enterprise IT", label: "IT Operations · 2022–2024", title: "Infrastructure Reliability & Procurement Governance", company: "KHNL Travels & Tours — Lagos", description: "Managed IT operations, technology procurement, and network troubleshooting while training staff on cybersecurity best practices.", tags: "IT Governance · Procurement · Network Security" },
  { category: "Full-Stack Web", label: "Deployment & Security", title: "Production Hosting, DNS & Web App Hardening", company: "Full-Stack Web & Infrastructure Delivery", description: "Delivery of web applications from development to production, including DNS, SSL, access control, and backups.", tags: "Next.js · DNS & SSL · API Security" },
];

export function WorkList() {
  const [filter, setFilter] = useState("All work");
  return <section className="shell section-rule"><div className="filter-list work-filters" role="group" aria-label="Filter work by discipline">{["All work", "Enterprise IT", "Full-Stack Web"].map((item) => <button key={item} type="button" className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="two-columns">{work.filter((item) => filter === "All work" || filter === item.category).map((item, index) => <article className="editorial-card work-card" key={item.title}><div>{index < 2 && <div className="work-visual" aria-hidden="true">{item.category === "Enterprise IT" ? <Network size={48} strokeWidth={1} /> : <Code2 size={48} strokeWidth={1} />}<span>{item.category}</span></div>}<p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p className="work-company">{item.company}</p><p>{item.description}</p></div><div className="card-bottom"><span>{item.tags}</span>{item.href && <Link href={item.href}>Read case study <ArrowRight size={16} /></Link>}</div></article>)}</div></section>;
}
