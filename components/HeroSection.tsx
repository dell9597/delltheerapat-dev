import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { translations, type Lang } from "@/lib/i18n";

export default function HeroSection({ lang }: { lang: Lang }) {
  const { hero, work } = translations[lang];

  return (
    <section className="border-b border-neutral-200 bg-stone-50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-28 sm:px-6 md:py-32 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-300">
            <MapPin size={16} aria-hidden="true" />{hero.location}
          </p>
          <h1 className="text-[clamp(3.4rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.075em]">
            Dell<br />Theerapat<span className="text-orange-600">.</span>
          </h1>
          <p className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">Frontend Developer</p>
          <p className="mt-3 max-w-lg text-base leading-7 text-neutral-600 dark:text-neutral-300">{hero.sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#work" className="inline-flex items-center gap-3 rounded-lg bg-neutral-950 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-white dark:text-neutral-950">{hero.cta1}<ArrowDownRight size={17} /></a>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-orange-500 underline-offset-4">{hero.cta2}<ArrowRight size={16} /></a>
          </div>
        </div>

        <div className="rounded-2xl bg-neutral-900 p-6 text-white dark:border dark:border-neutral-700 sm:p-9">
          <h2 className="mb-6 text-sm font-semibold text-orange-300">{work.badge}</h2>
          <ul className="border-t border-neutral-700">
            {work.projects.map((project, index) => (
              <li key={project.url} className="border-b border-neutral-700">
                <a href={`#project-${index + 1}`} className="group flex items-center justify-between gap-3 py-5 focus-visible:outline-orange-300">
                  <div>
                    <p className="text-xl font-semibold tracking-tight group-hover:text-orange-300 sm:text-2xl">{project.client}</p>
                    <p className="mt-1 text-sm leading-6 text-neutral-300">{project.title}</p>
                  </div>
                  <ArrowDownRight size={20} className="shrink-0 text-orange-300" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
