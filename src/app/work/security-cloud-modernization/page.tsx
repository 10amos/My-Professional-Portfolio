import Link from "next/link";
import { ArrowLeft, Network } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const metadata = { title: "Multi-Vendor Security & Cloud Modernization" };
const pillars = [
  ["Cybersecurity & API Security", "Fortinet · F5", "Perimeter hardening, web application protection, and access control."],
  ["Data Centre & HCI", "Dell · HPE · Nutanix", "Compute consolidation, hyperconverged infrastructure, and storage modernization."],
  ["Enterprise Networking", "Cisco · Huawei", "Core switching, campus routing, and resilient connectivity."],
  ["Cloud & Continuity", "Microsoft · Managed IT", "Hybrid cloud workloads, backup, and disaster recovery."],
];

export default function EnterpriseCaseStudy() {
  return <PageShell><section className="shell page-intro"><Link className="back-link" href="/work"><ArrowLeft size={16} /> Back to Selected Work</Link><p className="eyebrow">Enterprise IT · 2024 – 2026</p><h1>Multi-Vendor Security &amp; Cloud Modernization</h1><p className="lead">Structuring enterprise cybersecurity, data centre modernization, and disaster recovery solutions for technology leaders.</p><div className="metadata-grid">{[["Role", "Channel Sales & Account Manager"], ["Organization", "Infinity Global Technologies (IGT)"], ["Stakeholders", "CIOs, CTOs, CISOs & IT Heads"], ["OEM Ecosystem", "Microsoft, Fortinet, Dell, Cisco, HPE, Nutanix"]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section>
    <section className="shell section-rule"><div className="case-visual" aria-hidden="true"><Network size={76} strokeWidth={1} /><span>Enterprise infrastructure / Lagos, Nigeria</span></div></section>
    <section className="shell case-narrative"><aside><p className="eyebrow muted">Engagement Summary</p><h2>Aligning OEM engineering with executive priorities.</h2><p>Connecting security, compute, networking, and cloud continuity in a coherent technical and commercial roadmap.</p></aside><div className="case-copy"><article><h2>Context &amp; Discovery</h2><p>At Infinity Global Technologies, discovery sessions with enterprise technology leaders helped map business continuity risks, infrastructure priorities, and budget constraints.</p></article><article><h2>Architecture &amp; OEM Positioning</h2><p>Working alongside OEM presales engineers and distribution partners, discovery findings were translated into multi-vendor proposals balancing performance, supportability, and cost.</p><div className="pillar-list">{pillars.map(([title, vendors, detail]) => <div key={title}><strong>{title}</strong><span>{vendors}</span><p>{detail}</p></div>)}</div></article><article><h2>Commercial &amp; Technical Delivery</h2><p>The engagement included coordinating demonstrations, aligning distributor pricing, preparing proposals and quotations, and maintaining account relationships.</p></article></div></section>
    <section className="shell callout-wrap"><div className="callout"><div><h2>Planning an infrastructure or web initiative?</h2><p>Let&apos;s discuss your requirements.</p></div><Link className="button primary" href="/contact">Contact Amos</Link></div></section></PageShell>;
}
