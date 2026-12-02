import Reveal from "./Reveal";
import type { SkillGroup } from "@/lib/types";

const accents: Record<string, { border: string; chip: string; title: string }> = {
  coral: {
    border: "hover:border-coral hover:shadow-coral/25",
    chip: "hover:border-coral hover:text-coral",
    title: "text-coral",
  },
  violet: {
    border: "hover:border-violet hover:shadow-violet/25",
    chip: "hover:border-violet hover:text-violet",
    title: "text-violet",
  },
  cyan: {
    border: "hover:border-cyan hover:shadow-cyan/25",
    chip: "hover:border-cyan hover:text-cyan",
    title: "text-cyan",
  },
};

export default function Skills({ skillGroups }: { skillGroups: SkillGroup[] }) {
  return (
    <section id="competences" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Compétences<span className="text-coral">.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, i) => {
            const a = accents[group.accent];
            return (
              <Reveal key={group.title} delay={i * 120}>
                <article
                  className={`h-full rounded-3xl border-2 border-ink/10 dark:border-cream/15 bg-white/50 dark:bg-ink-soft/60 p-6 sm:p-7 hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0] transition-all duration-300 ${a.border}`}
                >
                  <h3 className={`font-display text-base font-bold uppercase tracking-wide ${a.title}`}>
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-full border border-ink/15 dark:border-cream/20 px-3.5 py-1.5 text-sm font-medium hover:-translate-y-0.5 transition-all duration-200 ${a.chip}`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
