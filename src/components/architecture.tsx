"use client";

import { useState } from "react";

const layers = [
  { title: "Experience", description: "Interfaces designed around the people using them." },
  { title: "Application", description: "Workflows and business logic connect the pieces." },
  { title: "Foundation", description: "Data and infrastructure support the experience." },
];

export function Architecture() {
  const [active, setActive] = useState<number | null>(null);
  return <div className="architecture">
    <div className="architecture-heading"><div><span>THE SYSTEM, SIMPLIFIED</span><h3>A connected approach.</h3></div><span>FIG. 01</span></div>
    <p>A conceptual view of the layers behind a considered digital product.</p>
    <div className="architecture-layers">{layers.map((layer, index) => <button key={layer.title} className={active === index ? "architecture-layer selected" : "architecture-layer"} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(index)} onBlur={() => setActive(null)}><span>0{index + 1}</span><b>{layer.title}</b><small>{layer.description}</small><span>↗</span></button>)}</div>
  </div>;
}
