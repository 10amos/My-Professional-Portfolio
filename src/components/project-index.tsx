"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/lib/projects";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "SaaS & Web Apps", "Enterprise IT", "Creative & Media"];

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const visible = projects.filter((project) => (filter === "All" || project.category === filter) && [project.name, project.description, project.label, project.category, ...project.tags].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <section className="shell index-controls"><div className="filter-list" role="group" aria-label="Filter projects by discipline">{filters.map((item) => <button type="button" className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>{item === "All" ? `All (${projects.length})` : item}</button>)}</div></section>
    <section className="shell section-rule">
      <div className="archive-heading"><div><p className="eyebrow muted">Archive</p><h2 className="section-title">Engineering &amp; project ledger</h2></div><div className="search-wrap"><Search size={16} aria-hidden="true" /><label className="sr-only" htmlFor="project-search">Search projects</label><input id="project-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects or technology..." /></div></div>
      <p className="result-count" aria-live="polite">Showing {visible.length} of {projects.length}</p>
      <div className="project-ledger">{visible.map((project) => <article className="project-row" key={project.slug}><span className="eyebrow">{project.number} / {project.category}</span><div><h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3><p>{project.label}</p></div><p>{project.description}</p><Link className="project-link" href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}><ArrowUpRight size={19} /></Link></article>)}</div>
      {visible.length === 0 && <p className="empty-state">No projects match your search. Try another term or filter.</p>}
    </section>
  </>;
}
