import Link from "next/link";
import { PageIntro, PageShell } from "@/components/page-shell";

export const metadata = { title: "Capabilities" };
const capabilities = [
  ["01 · Enterprise IT", "Enterprise Technology & Solutions", ["Enterprise networking, infrastructure modernization, and data centre solutions", "Cybersecurity, web application security, and API security", "Cloud computing, backup, disaster recovery, and managed IT services", "Enterprise mobility, RFID, IoT, and digital transformation", "OEM and distributor engagement across Microsoft, Dell, Cisco, HPE, Nutanix, Fortinet, Huawei, and F5"]],
  ["02 · Software Engineering", "Full-Stack Web Development", ["HTML5, CSS3, JavaScript, TypeScript, and responsive web design", "React.js, Next.js, and Tailwind CSS", "Node.js and RESTful API development and integration", "PostgreSQL and MySQL", "Git workflows, environment configuration, and secure coding"]],
  ["03 · Production Ops", "Web Hosting, Deployment & Security", ["Website deployment, maintenance, and performance optimization", "Domain management, DNS configuration, and SSL certificates", "Backup management, access control, and production troubleshooting"]],
  ["04 · Commercial Leadership", "Channel Sales & Account Management", ["Consultative selling, client needs assessment, and solution positioning", "Sales pipeline development, opportunity tracking, and negotiation", "C-suite stakeholder engagement"]],
] as const;
const credentials = [["2026", "Certificate in Cloud Computing", "IBM"], ["2025", "B.Sc in Business Management", "In view"], ["2025", "Certified in Computer Networking (N+)", "NIIT"], ["2024", "Certificate in Artificial Intelligence", "IBM"], ["2021", "Graduate Diploma in Software Engineering", "NIIT"], ["2019", "Certificate in Technical Support", "Coursera"], ["2017", "Technical Specialist", "Timtech Institute Inc."]];

export default function CapabilitiesPage() {
  return <PageShell><PageIntro eyebrow="Capabilities & Credentials" title="Technical depth paired with commercial execution." description="A structured overview of enterprise infrastructure domains, full-stack web engineering tools, and formal certifications." />
    <section className="shell section-rule"><div className="capability-grid">{capabilities.map(([label, title, items]) => <article className="editorial-card capability-card" key={label}><p className="eyebrow">{label}</p><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="shell section-rule" id="credentials"><p className="eyebrow">Credentials</p><h2 className="section-title">Education &amp; certifications</h2><div className="credentials">{credentials.map(([year, title, institution]) => <div key={title}><span>{year}</span><strong>{title}</strong><p>{institution}</p></div>)}</div></section>
    <section className="shell callout-wrap"><div className="callout"><div><h2>Ready to work together?</h2><p>Reach out directly for enterprise IT advisory or full-stack web engineering.</p></div><Link className="button primary" href="/contact">Contact Amos</Link></div></section>
  </PageShell>;
}
