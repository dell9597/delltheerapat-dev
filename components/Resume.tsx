"use client";
import { Download, ExternalLink } from "lucide-react";
import { resumeUrl } from "@/lib/i18n";
import { usePortfolio } from "./PortfolioShell";
export default function Resume() {
  const { t } = usePortfolio();
  return <section className="wrap inner"><h1>{t.resume}</h1><p className="lede">{t.resumeIntro}</p>
    <p className="label">{t.imageInfo}</p><div className="actions"><a className="button primary" href={resumeUrl} download><Download/>{t.download}</a>
    <a className="button" href={resumeUrl} target="_blank" rel="noopener noreferrer"><ExternalLink/>{t.open}</a></div>
    <img className="resume-image" src={resumeUrl} width={1414} height={2000} alt={t.resume + " · Theerapat Traikaew"}/>
    </section>;
}
