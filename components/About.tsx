import Reveal from "./Reveal";

type Props = { paragraphs: string[]; timeline: { period: string; role: string; detail: string }[] };

export default function About({ paragraphs, timeline }: Props) {
  return (
    <section id="a-propos" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            À propos<span className="text-coral">.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Reveal delay={100}>
            <div className="space-y-5 text-base leading-relaxed sm:text-lg">
              {paragraphs.map((paragraph, index) => (
                <p key={`${index}-${paragraph.slice(0, 12)}`} className={index === paragraphs.length - 1 ? "font-semibold" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="relative space-y-4 lg:before:absolute lg:before:bottom-5 lg:before:left-[-1.1rem] lg:before:top-5 lg:before:w-px lg:before:bg-gradient-to-b lg:before:from-violet lg:before:via-cyan lg:before:to-transparent">
            {timeline.map((item, i) => (
              <Reveal key={item.role} delay={150 + i * 100}>
                <article className="group relative rounded-2xl border-2 border-ink/10 bg-white/60 p-5 shadow-[0_8px_24px_rgba(22,16,33,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-violet hover:shadow-[6px_6px_0_0] hover:shadow-violet/30 dark:border-cream/15 dark:bg-ink-soft/60 lg:before:absolute lg:before:left-[-1.42rem] lg:before:top-6 lg:before:h-2 lg:before:w-2 lg:before:rounded-full lg:before:bg-violet lg:before:ring-4 lg:before:ring-cream dark:lg:before:ring-ink">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-violet">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
