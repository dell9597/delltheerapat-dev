import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://dell9597.github.io/delltheerapat-dev";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dell Theerapat | Frontend Developer",
    template: "%s | Dell Theerapat",
  },
  description:
    "Portfolio of Dell Theerapat, a frontend developer in Thailand building WordPress, React, and Next.js sites that are quick, clear, and easier to maintain.",
  keywords: [
    "Dell Theerapat",
    "Frontend Developer Thailand",
    "React Developer",
    "Next.js Developer",
    "WordPress Developer",
    "Tailwind CSS",
    "Web Performance",
  ],
  authors: [{ name: "Dell Theerapat" }],
  creator: "Dell Theerapat",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "th_TH",
    url: siteUrl,
    siteName: "Dell Theerapat Portfolio",
    title: "Dell Theerapat | Frontend Developer",
    description: "WordPress, React, and Next.js sites built with clear structure, responsive UI, and practical performance work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dell Theerapat | Frontend Developer",
    description: "WordPress, React, and Next.js sites built with clear structure, responsive UI, and practical performance work.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": siteUrl,
      "th-TH": siteUrl,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.variable} ${jetbrains.variable} font-sans antialiased bg-white dark:bg-neutral-950`}>
        <Script id="theme-logic" strategy="beforeInteractive">
          {`
            (function() {
              try {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (stored === 'dark' || (!stored && prefersDark)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            })();
          `}
        </Script>

        <Script
          id="json-ld-schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Dell Theerapat",
            jobTitle: "Frontend Developer",
            description: "Frontend developer working with React, Next.js, WordPress, responsive UI, and practical performance fixes.",
            url: siteUrl,
            sameAs: [
              "https://github.com/dell9597",
              "https://linkedin.com/in/dell-theerapat",
            ],
            knowsAbout: [
              "React", "Next.js", "TypeScript", "WordPress", "Tailwind CSS", "Web Performance", "SEO",
            ],
            email: "mailto:theerapat.traikaew@gmail.com",
          })}
        </Script>

        {children}
      </body>
    </html>
  );
}
