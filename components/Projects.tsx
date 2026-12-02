"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import ProjectReadmeModal from "./ProjectReadmeModal";
import { ArrowUpRight, GitHubIcon } from "./icons";
import type { Project } from "@/lib/types";

const accentStyles: Record<Project["accent"], string> = {
  coral: "hover:border-coral hover:shadow-coral/30",
  violet: "hover:border-violet hover:shadow-violet/30",
  cyan: "hover:border-cyan hover:shadow-cyan/30",
  mango: "hover:border-mango hover:shadow-mango/30",
  rose: "hover:border-rose hover:shadow-rose/30",
};

const accentText: Record<Project["accent"], string> = {
  coral: "text-coral",
  violet: "text-violet",
  cyan: "text-cyan",
  mango: "text-mango",
  rose: "text-rose",
};

export default function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projets" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Projets<span className="text-coral">.</span>
            </h2>
            <a
              href="https://github.com/Ataba-Keng?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold hover:text-coral transition-colors"
            >
              Tous les repos
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              <article
                role="button"
                tabIndex={0}
                aria-label={`Afficher le README de ${project.title}`}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border-2 border-ink/10 bg-white/60 p-6 shadow-[0_12px_30px_rgba(22,16,33,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0] dark:border-cream/15 dark:bg-ink-soft/60 sm:p-8 ${i === 0 ? "md:min-h-[20rem] md:p-10" : ""} ${accentStyles[project.accent]}`}
              >
                {i === 0 && <span className="absolute right-6 top-6 rounded-full bg-coral/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-coral">Projet phare</span>}
                <div className="flex items-start justify-between gap-4">
                  <h3 className={`max-w-[80%] font-display text-lg font-bold leading-snug sm:text-xl ${i === 0 ? "md:text-2xl" : ""}`}>
                    {project.title}
                  </h3>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Voir ${project.title} sur GitHub`}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink/15 dark:border-cream/20 group-hover:border-current hover:bg-ink hover:text-cream dark:hover:bg-cream dark:hover:text-ink transition-all duration-300"
                  >
                    <GitHubIcon />
                  </a>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed opacity-80 sm:text-base">
                  {project.description}
                </p>

                <p className={`mt-5 text-sm font-semibold ${accentText[project.accent]}`}>
                  {project.metric}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-ink/15 dark:border-cream/20 px-3 py-1 text-xs font-medium opacity-90 group-hover:border-current transition-colors duration-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <p
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${accentText[project.accent]}`}
                >
                  Lire le README
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <ProjectReadmeModal
          key={selected.title}
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
