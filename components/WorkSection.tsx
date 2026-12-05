"use client";
import { ArrowUpRight } from "lucide-react";
import { assetRoot, projects } from "@/lib/i18n";
import { usePortfolio } from "./PortfolioShell";

export default function WorkSection() {
  const { lang, t } = usePortfolio();
  return <section className="wrap inner"><h1>{t.projects}</h1><p className="lede">{t.projectsIntro}</p>
    <div className="projects">{projects.map(project => <article className="project" key={project.id}>
      <img src={assetRoot + "/projects/" + project.id + ".jpg"} alt={project.name} width="1280" height="800" loading="lazy"/>
      <div className="project-info"><div className="label">{project.tags.join(" · ")}</div><h2>{project.name}</h2><p>{project[lang]}</p>
      <div className="actions"><a className="button" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={t.live + " · " + project.name}>
        {t.live}<ArrowUpRight aria-hidden="true"/>
      </a></div></div>
    </article>)}</div>
  </section>;
}
