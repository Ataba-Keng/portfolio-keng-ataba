export default function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 dark:border-cream/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm opacity-70 sm:flex-row sm:px-8">
        <p className="font-display text-xs font-semibold uppercase tracking-widest">
           Kéng Ataba — Casablanca, Maroc
        </p>
        <p>
          Next.js + Tailwind CSS · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
