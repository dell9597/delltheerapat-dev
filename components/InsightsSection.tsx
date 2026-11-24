import { translations, type Lang } from "@/lib/i18n";

export default function InsightsSection({ lang }: { lang: Lang }) {
  const t = translations[lang].insights;

  return (
    <section id="insights" className="bg-stone-50 py-16 dark:bg-neutral-950 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold text-orange-700 dark:text-orange-300">{t.badge}</p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{t.headline} {t.headlineAccent}</h2>
        </div>
        <div className="divide-y divide-neutral-300 border-y border-neutral-300 dark:divide-neutral-700 dark:border-neutral-700">
          {t.posts.map(post => (
            <article key={post.tag} className="py-6">
              <p className="mb-2 text-sm text-neutral-600 dark:text-neutral-400">{post.tag} · {post.date}</p>
              <h3 className="text-xl font-semibold leading-snug">{post.title}</h3>
              <p className="mt-2 leading-7 text-neutral-600 dark:text-neutral-300">{post.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
