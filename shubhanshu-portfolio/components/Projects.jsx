"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../lib/content";
import TechnologyLogo from "./TechnologyLogo";
import BuildReveal from "./BuildReveal";

function ProjectPreview({ project }) {
  const screenshot = (
    <a href={project.site} target="_blank" rel="noreferrer"
      className="project-image" aria-label={"Visit " + project.title}>
      <span className="project-screen">
        <Image src={project.img} alt={project.title + " interface"} fill
          sizes="(max-width:720px) 90vw, 540px" />
      </span>
    </a>
  );
  return project.featured
    ? <BuildReveal project={project}>{screenshot}</BuildReveal>
    : screenshot;
}

export default function Projects() {
  const [all, setAll] = useState(false);
  return (
    <section id="projects" className="wrap chapter">
      <div className="section-head">
        <h2>
          Projects<span>.</span>
        </h2>
        <div className="filters" aria-label="Filter projects">
          {["Featured", "All projects"].map((name, i) => (
            <button
              key={name}
              aria-pressed={all === Boolean(i)}
              onClick={() => setAll(Boolean(i))}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => all || p.featured)
          .map((p) => (
            <article className="project" key={p.title}>
              <ProjectPreview project={p} />
              <div className="project-copy">
                <span className="mono">{p.year}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul className="tags">
                  {p.tech.map((t) => {
                    const technology = t.trim();
                    return (
                      <li key={technology}>
                        <TechnologyLogo name={technology} />
                        {technology}
                      </li>
                    );
                  })}
                </ul>
                <div className="project-links">
                  <a className="action-link action-main" href={p.site} target="_blank" rel="noreferrer">
                    Live site <span className="action-arrow"><ArrowUpRight size={15}/></span>
                  </a>
                  <a className="action-link action-secondary" href={p.repo} target="_blank" rel="noreferrer">
                    <Github size={15} /> Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
