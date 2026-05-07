"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { translations, Lang } from "@/lib/i18n";

const techStack = [
  { name: "Next.js", color: "#000000", bg: "bg-neutral-100 dark:bg-neutral-800" },
  { name: "TypeScript", color: "#3178C6", bg: "bg-blue-50 dark:bg-blue-950/40" },
  { name: "React", color: "#61DAFB", bg: "bg-sky-50 dark:bg-sky-950/40" },
  { name: "WordPress", color: "#21759B", bg: "bg-cyan-50 dark:bg-cyan-950/40" },
  { name: "WooCommerce", color: "#7F54B3", bg: "bg-purple-50 dark:bg-purple-950/40" },
  { name: "Tailwind", color: "#06B6D4", bg: "bg-teal-50 dark:bg-teal-950/40" },
  { name: "GSAP", color: "#88CE02", bg: "bg-green-50 dark:bg-green-950/40" },
  { name: "Framer Motion", color: "#0055FF", bg: "bg-indigo-50 dark:bg-indigo-950/40" },
];

const brands = ["Perine Property", "The Neighbors", "Wash & Go", "Perine Luft", "Code Clean"];

export default function TrustBar({ lang }: { lang: Lang }) {
  const t = translations[lang].trust;

  return (
    <section className="py-20 bg-white dark:bg-neutral-950 border-y border-neutral-100 dark:border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-10"
          >
            <span className="h-px w-8 bg-orange-500/30" />
            <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 tracking-[0.4em] uppercase">
              {t.label}
            </p>
            <span className="h-px w-8 bg-orange-500/30" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {brands.map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 px-4 py-5 text-center"
              >
                <span className="text-sm md:text-base font-bold text-neutral-500 dark:text-neutral-400">
                  {brand}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold text-orange-500/80 tracking-[0.2em] uppercase mb-10 flex items-center gap-2"
            >
              <Sparkles className="w-3 h-3" />
              {t.techLabel}
            </motion.p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-3 ${tech.bg} border border-neutral-100 dark:border-neutral-800 px-6 py-3 rounded-xl text-sm font-bold text-neutral-700 dark:text-neutral-300 transition-all hover:border-orange-500/20 shadow-sm`}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: tech.color,
                      boxShadow: `0 0 12px ${tech.color}`,
                    }}
                  />
                  {tech.name}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
