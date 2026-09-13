import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#a-propos", label: "À propos" },
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink/5 dark:border-cream/10 bg-cream/80 dark:bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight hover:text-coral transition-colors"
        >
          SKA<span className="text-coral">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline text-sm font-medium opacity-80 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-coral px-4 py-1.5 text-sm font-semibold text-cream hover:bg-ink dark:hover:bg-coral dark:hover:text-ink hover:-translate-y-0.5 transition-all duration-300 sm:inline-block"
          >
            Me contacter
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
