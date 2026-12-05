import type { Metadata } from "next";
import localFont from "next/font/local";
import PortfolioShell from "@/components/PortfolioShell";
import { email } from "@/lib/i18n";
import "./globals.css";

const mono = localFont({ src: "./fonts/PTMono-Regular.ttf", variable: "--mono", display: "swap" });
const thai = localFont({ src: [
  { path: "./fonts/IBMPlexSansThai-Regular.ttf", weight: "400" },
  { path: "./fonts/IBMPlexSansThai-SemiBold.ttf", weight: "600" },
], variable: "--thai", display: "swap" });
const site = "https://dell9597.github.io/delltheerapat-dev/";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Dell Theerapat | Frontend Developer", template: "%s | Dell Theerapat" },
  description: "Theerapat Traikaew, frontend developer in Bangkok. Explore selected React and WordPress projects, experience and resume.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.classList.toggle('light',localStorage.getItem('theme')==='light')}catch{}" }}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "Person", name: "Theerapat Traikaew", alternateName: "Dell Theerapat",
      jobTitle: "Frontend Developer", url: site, email: "mailto:" + email, sameAs: ["https://github.com/dell9597","https://linkedin.com/in/dell-theerapat"],
    }) }}/>
  </head><body className={mono.variable + " " + thai.variable}><PortfolioShell>{children}</PortfolioShell></body></html>;
}
