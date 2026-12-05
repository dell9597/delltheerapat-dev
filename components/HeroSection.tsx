"use client";
import Link from "next/link";
import { ArrowRight, MapPin, Mail } from "lucide-react";
import { assetRoot } from "@/lib/i18n";
import { usePortfolio } from "./PortfolioShell";
import { ResponsiveArt } from "./FrontendArt";
import TypewriterRole from "./TypewriterRole";
import ContactSection from "./ContactSection";

export default function HeroSection() {
  const { lang, t } = usePortfolio();
  return <><section className="hero wrap">
    <div className="hero-copy"><p className="hello">{t.hello}</p>
      <h1>Dell<br/><em>Theerapat.</em></h1><TypewriterRole key={lang} role={t.role} available={t.available} lang={lang}/>
      <div className="actions">
        <Link className="button primary" href="/projects/">{t.view}<ArrowRight/></Link>
        <a className="button" href="#contact"><Mail/>{t.contact}</a></div>
    </div>
    <ResponsiveArt/>
  </section>
    <section className="introduce wrap">
      <div>
        <h2>{t.introHeading[0]}<em>{t.introHeading[1]}</em>{t.introHeading[2]}</h2>
        {t.introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <img src={assetRoot + "/theerapat.jpg"} alt="Theerapat Traikaew" width="241" height="295" loading="lazy"/>
    </section>
    <section className="facts wrap">
    <div><small>{t.location}</small><strong><MapPin size={16}/>{t.city}</strong></div>
    <div><small>{t.experience}</small><strong>{t.years}</strong></div>
    <div><small>{t.stack}</small><strong>React · Next.js · WordPress</strong></div></section>
    <ContactSection/></>;
}
