import Link from "next/link";
import { PageShell, PageIntro } from "@/components/page-shell";
import { ProjectIndex } from "@/components/project-index";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return <PageShell><PageIntro eyebrow="Project Index" title="Selected projects & technical engagements" description="A selection of full-stack web applications, digital experiences, and enterprise technology projects." /><ProjectIndex /><section className="shell callout-wrap"><div className="callout"><div><h2>Need architecture or full-stack delivery?</h2><p>Let&apos;s discuss your next product or technology initiative.</p></div><Link className="button primary" href="/contact">Get in touch</Link></div></section></PageShell>;
}
