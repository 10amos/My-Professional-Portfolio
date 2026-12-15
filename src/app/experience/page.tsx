import Link from "next/link";
import { PageIntro, PageShell } from "@/components/page-shell";

export const metadata = { title: "Experience" };

const roles = [
  { date: "2024 – 2026", location: "Lagos, Nigeria", title: "Channel Sales Manager / Account Manager", company: "Infinity Global Technologies (IGT)", description: "Developed enterprise customer, OEM, and distributor relationships across cybersecurity, cloud infrastructure, networking, data centre modernization, and disaster recovery.", bullets: ["Conducted discovery with CIOs, CTOs, CISOs, and infrastructure heads.", "Coordinated OEM presales, demonstrations, pricing, and commercial proposals.", "Managed opportunity pipelines, account planning, and partner relationships."] },
  { date: "2022 – 2024", location: "Lagos, Nigeria", title: "IT Manager", company: "KHNL Travels & Tours", description: "Directed internal IT operations across business platforms and network infrastructure.", bullets: ["Managed IT budgets, vendor evaluation, and technology procurement.", "Coordinated technical support, maintenance, and network troubleshooting.", "Trained staff on digital tools and cybersecurity best practices."] },
  { date: "2020 – 2022", location: "Lagos, Nigeria", title: "Frontend Developer", company: "Adamics Consultancy Limited", description: "Designed and maintained responsive web applications using HTML, CSS, JavaScript, and TypeScript.", bullets: ["Engineered reusable, cross-device UI components.", "Integrated RESTful APIs for dynamic data exchange, validation, and state management."] },
  { date: "2017 – 2020", location: "Rivers State, Nigeria", title: "Technology Operations Analyst", company: "Charly & Jedy Global Resources Limited", description: "Provided technical and operational support to minimize business disruptions.", bullets: ["Analyzed operational datasets to support management planning.", "Authored operational manuals, reports, and presentations."] },
];

export default function ExperiencePage() {
  return <PageShell><PageIntro eyebrow="Career Ledger · 2017 – 2026" title="Seven+ years across enterprise IT, channel sales, and web engineering." description="From frontline systems operations in Rivers State to frontend software engineering and enterprise account leadership in Lagos." />
    <section className="shell section-rule"><div className="ledger">{roles.map((role) => <article className="ledger-row" key={role.company}><div className="ledger-date"><span>{role.date}</span><small>{role.location}</small></div><div><h2>{role.title}</h2><p>{role.company}</p></div><div><p>{role.description}</p><ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div></section>
    <section className="shell callout-wrap"><div className="callout"><div><h2>Explore technical capabilities &amp; credentials</h2><p>Review the full stack, OEM ecosystem, and certifications.</p></div><div className="actions"><a className="button secondary" href="/resume">Download résumé</a><Link className="button secondary" href="/capabilities">View capabilities</Link></div></div></section>
  </PageShell>;
}
