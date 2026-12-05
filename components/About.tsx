"use client";
import Link from "next/link";
import { ArrowRight, Atom, Braces, Code2, Database, Figma, GitBranch, MousePointer2, ShoppingBag, Wind } from "lucide-react";
import { ComponentArt } from "./FrontendArt";
import { usePortfolio } from "./PortfolioShell";

const skills = [
  { name: "React", icon: Atom }, { name: "TypeScript", icon: Braces },
  { name: "Next.js", icon: Code2 }, { name: "JavaScript", icon: Braces },
  { name: "WordPress", icon: Database }, { name: "WooCommerce", icon: ShoppingBag },
  { name: "Tailwind CSS", icon: Wind }, { name: "GSAP", icon: MousePointer2 },
  { name: "Figma", icon: Figma }, { name: "Git", icon: GitBranch },
];

export default function About() {
  const { t } = usePortfolio();
  return <section className="profile-page">
    <div className="wrap">
      <div className="profile-hero">
        <div className="profile-copy">
          <h1>{t.who[0]}<em>{t.who[1]}</em></h1>
          <p>{t.bio}</p>
          <p>{t.background}</p>
          <p>{t.workLead}</p>
          <ul>{t.highlights.map(item => <li key={item}><ArrowRight size={16} aria-hidden="true"/>{item}</li>)}</ul>
        </div>
        <ComponentArt/>
      </div>
      <section className="professional-skills">
        <h2>{t.skillset[0]}<em>{t.skillset[1]}</em></h2>
        <ul>{skills.map(({ name, icon: Icon }) => <li key={name}><Icon size={20} aria-hidden="true"/>{name}</li>)}</ul>
      </section>
      <section className="profile-history"><h2>{t.experience}</h2>
        {["Neighbors and Friends Ltd.", "G-TECH & APPLICATION CO,LTD."].map((company, i) =>
          <article className="job" key={company}><small>{t.dates[i]}</small><h3>{company}</h3><p>{t.roles[i]}</p></article>)}
        <Link className="button" href="/resume/">{t.nav[3]}<ArrowRight/></Link>
      </section>
    </div>
  </section>;
}
