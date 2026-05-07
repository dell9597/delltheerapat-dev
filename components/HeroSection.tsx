"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MousePointer2 } from "lucide-react";
import { translations, Lang } from "@/lib/i18n";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSection({ lang }: { lang: Lang }) {
  const t = translations[lang].hero;
  const container = useRef<HTMLDivElement>(null);
  const blob1 = useRef<HTMLDivElement>(null);
  const blob2 = useRef<HTMLDivElement>(null);
  const codeCard = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = clientX / window.innerWidth - 0.5;
      const yPos = clientY / window.innerHeight - 0.5;

      gsap.to(blob1.current, { x: xPos * 50, y: yPos * 50, duration: 2, ease: "power2.out" });
      gsap.to(blob2.current, { x: xPos * -30, y: yPos * -30, duration: 2, ease: "power2.out" });
    };

    const handleCardMove = (e: MouseEvent) => {
      if (!codeCard.current) return;
      const rect = codeCard.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dx = x - rect.width / 2;
      const dy = y - rect.height / 2;

      gsap.to(codeCard.current, {
        rotateY: dx / 12,
        rotateX: -dy / 12,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const resetCard = () => {
      gsap.to(codeCard.current, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    codeCard.current?.addEventListener("mousemove", handleCardMove);
    codeCard.current?.addEventListener("mouseleave", resetCard);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      codeCard.current?.removeEventListener("mousemove", handleCardMove);
      codeCard.current?.removeEventListener("mouseleave", resetCard);
    };
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-screen flex items-center overflow-hidden bg-stone-50 dark:bg-neutral-950 pt-16">
      <div className="absolute inset-0 grid-dot opacity-60 dark:opacity-30" />
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-orange-100/70 to-transparent dark:from-orange-950/20 pointer-events-none" />
      <div ref={blob1} className="absolute top-20 right-0 w-[520px] h-[520px] bg-orange-400/15 dark:bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div ref={blob2} className="absolute bottom-4 left-0 w-[420px] h-[420px] bg-sky-300/15 dark:bg-sky-700/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
        <div className="max-w-4xl">
          <motion.div {...fadeUp(0.1)} className="flex flex-wrap items-center gap-3 mb-8">
            <span className="flex items-center gap-2 bg-white/80 dark:bg-neutral-900/80 border border-orange-200 dark:border-orange-800/60 text-orange-700 dark:text-orange-300 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm shadow-orange-200/40 dark:shadow-none hover:scale-105 transition-transform cursor-default">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
              {t.badge}
            </span>
            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
              {t.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="max-w-5xl text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.03] tracking-tight text-neutral-950 dark:text-white mb-7"
          >
            <span className="block">{t.headline1}</span>
            <span className="block text-gradient">{t.headline2}</span>
            <span className="block">{t.headline3}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.35)}
            className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed mb-10"
          >
            {t.sub}
          </motion.p>

          <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-4 mb-16 sm:mb-20">
            <a href="#work" className="group flex items-center gap-2 bg-neutral-950 hover:bg-orange-600 dark:bg-white dark:hover:bg-orange-500 text-white dark:text-neutral-950 dark:hover:text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-orange-500/25 active:scale-95 text-sm sm:text-base">
              {t.cta1}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="group flex items-center gap-2 bg-white/85 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:border-orange-400 hover:text-orange-600 dark:hover:border-orange-500 dark:hover:text-orange-300 text-sm sm:text-base hover:shadow-md">
              <MousePointer2 className="w-4 h-4" />
              {t.cta2}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl"
          >
            {[
              { value: t.stat1, label: t.stat1sub },
              { value: t.stat2, label: t.stat2sub },
              { value: t.stat3, label: t.stat3sub },
            ].map((stat) => (
              <div key={stat.value} className="group cursor-default rounded-2xl border border-white/70 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 px-5 py-4 shadow-sm backdrop-blur">
                <div className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mb-1 group-hover:text-orange-500 group-hover:-translate-y-0.5 transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2"
          style={{ perspective: 1000 }}
        >
          <div ref={codeCard} className="w-96 bg-neutral-950 dark:bg-neutral-900 rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden cursor-pointer">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-neutral-800 bg-neutral-900">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="ml-auto text-xs text-neutral-500 font-mono">handoff-notes.ts</span>
            </div>
            <div className="p-5 font-mono text-xs leading-relaxed select-none">
              <div className="text-neutral-500">{"// "}{t.codeTitle}</div>
              <div className="mt-2">
                <span className="text-purple-400">const</span> <span className="text-blue-300">build</span> <span className="text-neutral-400"> = {"{"}</span>
              </div>
              {[t.codeLine1, t.codeLine2, t.codeLine3].map((line) => (
                <div key={line} className="ml-4 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                  <span className="text-green-300">"{line}"</span>
                </div>
              ))}
              <div className="text-neutral-400">{"}"}</div>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-orange-400">{">"}</span>
                <span className="text-neutral-300">{t.ready}</span>
                <span className="inline-block w-1.5 h-3.5 bg-orange-400 animate-pulse rounded-sm ml-0.5" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium tracking-widest uppercase">{t.scroll}</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }} className="w-4 h-6 border border-neutral-300 dark:border-neutral-600 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-1.5 bg-orange-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
