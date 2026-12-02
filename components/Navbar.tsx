"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#a-propos", label: "À propos" },
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink/5 bg-cream/85 backdrop-blur-md dark:border-cream/10 dark:bg-ink/85">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8" aria-label="Navigation principale">
        <a href="#top" onClick={() => setOpen(false)} className="font-display text-lg font-extrabold tracking-tight transition-colors hover:text-coral">
          SKA<span className="text-coral">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-underline text-sm font-medium opacity-80 transition-opacity hover:opacity-100">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#contact" onClick={() => setOpen(false)} className="hidden rounded-full bg-coral px-4 py-1.5 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink dark:hover:bg-coral dark:hover:text-ink sm:inline-block">
            Me contacter
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/15 text-lg transition-colors hover:border-coral hover:text-coral dark:border-cream/25 md:hidden"
          >
            <span aria-hidden>{open ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="border-t border-ink/10 bg-cream px-5 pb-5 pt-3 shadow-lg dark:border-cream/10 dark:bg-ink md:hidden">
          <ul className="mx-auto max-w-6xl space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-base font-semibold transition-colors hover:bg-coral/10 hover:text-coral">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#contact" onClick={() => setOpen(false)} className="block rounded-full bg-coral px-4 py-3 text-center font-bold text-cream">
                Discutons de votre projet
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
