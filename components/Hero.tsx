import Reveal from "./Reveal";
import { ArrowUpRight, DownloadIcon, GitHubIcon } from "./icons";
import { marqueeItems, socials } from "@/lib/data";

const stats = [
  { value: "50 000+", label: "transactions/jour ingérées" },
  { value: "99,8 %", label: "disponibilité en production" },
  { value: "−20 %", label: "coûts de stockage cloud" },
  { value: "85 %", label: "précision modèle médical" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      {/* Blobs décoratifs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-coral/25 dark:bg-coral/20 blur-3xl animate-float" />
        <div
          className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-violet/25 dark:bg-violet/20 blur-3xl animate-float-slow"
          style={{ "--float-rotate": "0deg" } as React.CSSProperties}
        />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-mango/30 dark:bg-mango/15 blur-3xl animate-float-slow" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink/10 dark:border-cream/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
            ML &amp; Data Engineer · Freelance — Casablanca, Maroc
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="font-display text-[2.6rem] leading-[1.05] font-extrabold uppercase tracking-tight sm:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-coral via-rose to-violet bg-clip-text text-transparent">
              Kéng Ataba
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">
            Deux ans à faire tourner des pipelines et des modèles{" "}
            <strong className="font-semibold text-coral">en production</strong> — pas
            seulement en notebook. De l&apos;ingestion (AWS, Spark, Airflow, dbt,
            Kafka) jusqu&apos;à l&apos;inférence, avec des résultats chiffrés à la clé.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-cream shadow-[4px_4px_0_0] shadow-coral hover:shadow-[6px_6px_0_0] hover:shadow-violet hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 dark:bg-cream dark:text-ink"
            >
              Me contacter
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="/cv/Keng_ATABA_CV_ML_Engineer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink/15 dark:border-cream/25 px-6 py-3 font-semibold hover:border-coral hover:text-coral transition-colors duration-300"
            >
              <DownloadIcon className="transition-transform duration-300 group-hover:translate-y-0.5" />
              CV (PDF)
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/15 dark:border-cream/25 hover:border-violet hover:text-violet hover:-translate-y-0.5 transition-all duration-300"
            >
              <GitHubIcon />
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <dl className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border-2 border-ink/10 dark:border-cream/15 bg-white/50 dark:bg-ink-soft/60 p-4 hover:border-coral hover:-translate-y-1 transition-all duration-300"
              >
                <dt className="order-2 text-xs leading-snug opacity-70">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-coral sm:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Marquee stack */}
      <div className="mt-20 border-y-2 border-ink/10 dark:border-cream/10 py-4 overflow-hidden select-none">
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center font-display text-sm font-semibold uppercase tracking-widest opacity-60">
                  <span className="px-6">{item}</span>
                  <span className="text-coral">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
