import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Architecture } from "@/components/architecture";
import { projects } from "@/lib/projects";
import VaultBridge from "@/content/vaultbridge.mdx";
import StockRoom from "@/content/stockroom.mdx";
import GLGlow from "@/content/gl-glow.mdx";
import TechSquare from "@/content/tech-square-solutions.mdx";
import JoyGlobal from "@/content/joy-global.mdx";
import QueenpearlProduction from "@/content/queenpearl-production.mdx";

const content: Record<string, React.ComponentType> = {
  vaultbridge: VaultBridge,
  stockroom: StockRoom,
  "gl-glow": GLGlow,
  "tech-square-solutions": TechSquare,
  "joy-global": JoyGlobal,
  "queenpearl-production": QueenpearlProduction,
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.description, openGraph: { title: `${project.name} | Amos Sunday`, description: project.description } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const Content = content[slug];
  if (!project || !Content) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return <PageShell>
    <section className="shell page-intro"><Link className="back-link" href="/projects"><ArrowLeft size={16} /> Back to project index</Link><p className="eyebrow">Case Study / {project.number} · {project.label}</p><h1>{project.name}</h1><p className="lead">{project.description}</p><div className="metadata-grid"><div><span>Project</span><strong>{project.name}</strong></div><div><span>Area</span><strong>{project.category}</strong></div><div><span>Focus</span><strong>{project.tags.join(" · ")}</strong></div>{project.url && <div><span>Website</span><a href={project.url} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={15} /></a></div>}</div></section>
    <section className="shell case-narrative" id="overview"><aside><p className="eyebrow muted">Project Overview</p><h2>{project.name}</h2><p>{project.description}</p></aside><div className="case-copy"><div className="prose"><Content /></div>{project.showArchitecture !== false && <Architecture />}</div></section>
    <section className="shell callout-wrap"><div className="callout"><div><p className="eyebrow">Up next / {next.number}</p><h2>{next.name}</h2><p>{next.description}</p></div><Link className="button secondary" href={`/projects/${next.slug}`}>Next project <ArrowUpRight size={16} /></Link></div></section>
  </PageShell>;
}
