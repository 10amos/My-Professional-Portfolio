import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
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

  return <div id="top"><Header /><main id="main">
    <section className="detail-hero shell"><Link className="back-link" href="/#projects"><ArrowLeft size={16} /> ALL PROJECTS</Link><div className="detail-hero-grid"><div><p className="eyebrow"><span className="eyebrow-line" /> CASE STUDY / {project.number}</p><h1>{project.name}<span>.</span></h1><p>{project.description}</p><div className="tag-row detail-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className={`detail-visual art-${project.theme}`}><div className="art-grid" /><div className="detail-visual-text"><span>{project.label}</span><strong>{project.name}<i>.</i></strong><small>SELECTED WORK / {project.number}</small></div><span className="detail-visual-star">✳</span></div></div><a className="detail-scroll" href="#overview">EXPLORE THE PROJECT <ArrowDown size={15} /></a></section>
    <section className="detail-body shell" id="overview"><aside className="detail-sidebar"><p>PROJECT DETAILS</p><div><span>PROJECT</span><b>{project.name}</b></div><div><span>AREA</span><b>{project.category}</b></div><div><span>FOCUS</span><b>{project.tags.join(" / ")}</b></div>{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={16} /></a>}</aside><div className="detail-content"><p className="eyebrow"><span className="eyebrow-line" /> THE OVERVIEW</p><div className="prose"><Content /></div>{project.showArchitecture !== false && <Architecture />}</div></section>
    <section className="detail-next"><div className="shell"><span>UP NEXT / {next.number}</span><Link href={`/projects/${next.slug}`}>{next.name} <ArrowUpRight /></Link><p>{next.description}</p></div></section>
  </main><Footer /></div>;
}
