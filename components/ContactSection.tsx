"use client";
import { email } from "@/lib/i18n";
import { usePortfolio } from "./PortfolioShell";
export default function ContactSection() {
  const { t } = usePortfolio();
  return <section id="contact" className="wrap contact"><div><h2>{t.contact}</h2><a className="inline-link" href={"mailto:" + email}>{email}</a></div>
    <form onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const subject = encodeURIComponent("Portfolio inquiry from " + data.get("name"));
      const body = encodeURIComponent(data.get("email") + "\n\n" + data.get("message"));
      window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
    }}><label>{t.name}<input name="name" autoComplete="name" required/></label><label>Email<input name="email" type="email" autoComplete="email" required/></label>
    <label className="wide">{t.message}<textarea name="message" rows={3} required/></label><button className="button">{t.send}</button></form></section>;
}
