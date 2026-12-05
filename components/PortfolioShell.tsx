"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, UserRound, Layers, FileText, Sun, Moon, Menu, X, Mail, Github, Linkedin } from "lucide-react";
import { translations, email, type Lang } from "@/lib/i18n";

const Language = createContext<Lang>("en");
export function usePortfolio() {
  const lang = useContext(Language);
  return { lang, t: translations[lang] };
}
const routes = ["/", "/about/", "/projects/", "/resume/"];
const icons = [House, UserRound, Layers, FileText];

export default function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [menu, setMenu] = useState(false);
  const pathname = usePathname().replace(/\/$/, "");
  const t = translations[lang];
  useEffect(() => {
    if (localStorage.getItem("lang") === "th") setLang("th");
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return <Language.Provider value={lang}>
    <a className="skip" href="#content">{t.skip}</a>
    <header className="site-header"><div className="wrap bar">
      <Link href="/" className="brand" onClick={() => setMenu(false)} aria-label="Dell Theerapat">dell<span>.dev</span></Link>
      <nav id="site-nav" className={menu ? "is-open" : ""}>{routes.map((href, i) => {
        const Icon = icons[i];
        return <Link key={href} href={href} aria-current={pathname === href.replace(/\/$/, "") ? "page" : undefined} onClick={() => setMenu(false)}><Icon size={16}/>{t.nav[i]}</Link>;
      })}</nav>
      <div className="switches"><button onClick={() => {
        const next = lang === "en" ? "th" : "en";
        setLang(next); localStorage.setItem("lang", next);
      }} aria-label={lang === "en" ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"}>{lang === "en" ? "TH" : "EN"}</button>
      <button aria-label={t.theme} onClick={() => {
        const light = document.documentElement.classList.toggle("light");
        localStorage.setItem("theme", light ? "light" : "dark");
      }}><Sun className="sun" size={18}/><Moon className="moon" size={18}/></button>
      <a href="https://github.com/dell9597" target="_blank" rel="noopener noreferrer" aria-label="GitHub · dell9597">
        <Github size={18} aria-hidden="true"/>
      </a>
      <button className="menu-toggle" aria-label={t.menu} aria-controls="site-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
    </div></header>
    <main id="content">{children}</main>
    <footer className="wrap foot"><span>© {new Date().getFullYear()} Theerapat Traikaew</span><div>
      <a href={"mailto:" + email} aria-label="Email"><Mail/></a>
      <a href="https://github.com/dell9597" aria-label="GitHub"><Github/></a>
      <a href="https://linkedin.com/in/dell-theerapat" aria-label="LinkedIn"><Linkedin/></a>
    </div></footer>
  </Language.Provider>;
}
