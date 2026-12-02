import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon, PhoneIcon } from "./icons";
type Socials = { email: string; github: string; linkedin: string; phone: string };

export default function Contact({ socials }: { socials: Socials }) {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Contact<span className="text-coral">.</span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Une mission data ou ML à confier ? Je réponds vite et je parle
            chiffres. Disponible immédiatement, basé à Casablanca.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <a
            href={`mailto:${socials.email}`}
            className="group mt-10 block w-fit"
          >
            <span className="font-display text-xl font-bold underline decoration-coral decoration-4 underline-offset-8 break-all group-hover:decoration-violet transition-colors sm:text-3xl">
              {socials.email}
            </span>
          </a>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              href: socials.github,
              label: "GitHub",
              sub: "github.com/Ataba-Keng",
              icon: <GitHubIcon className="h-5 w-5" />,
              hover: "hover:border-violet hover:text-violet",
            },
            {
              href: socials.linkedin,
              label: "LinkedIn",
              sub: "in/Kéng-Ataba",
              icon: <LinkedInIcon className="h-5 w-5" />,
              hover: "hover:border-cyan hover:text-cyan",
            },
            {
              href: `tel:${socials.phone.replace(/\s/g, "")}`,
              label: "Téléphone",
              sub: socials.phone,
              icon: <PhoneIcon className="h-5 w-5" />,
              hover: "hover:border-coral hover:text-coral",
            },
          ].map((link, i) => (
            <Reveal key={link.label} delay={250 + i * 100}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`flex items-center gap-4 rounded-2xl border-2 border-ink/10 dark:border-cream/15 bg-white/50 dark:bg-ink-soft/60 p-5 hover:-translate-y-1 hover:shadow-[6px_6px_0_0] hover:shadow-ink/10 dark:hover:shadow-cream/10 transition-all duration-300 ${link.hover}`}
              >
                {link.icon}
                <span>
                  <span className="block font-semibold">{link.label}</span>
                  <span className="block text-sm opacity-70">{link.sub}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
