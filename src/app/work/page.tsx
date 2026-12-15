import Link from "next/link";
import { PageIntro, PageShell } from "@/components/page-shell";
import { WorkList } from "@/components/work-list";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return <PageShell><PageIntro eyebrow="Selected Work" title="Enterprise solutions & shipped software" description="Case studies across multi-vendor enterprise infrastructure, IT operations governance, and full-stack web delivery." /><WorkList /><section className="shell callout-wrap"><div className="callout"><div><h2>Looking for the full project archive?</h2><p>Browse the portfolio of engineering and technology projects.</p></div><Link className="button secondary" href="/projects">Open project index</Link></div></section></PageShell>;
}
