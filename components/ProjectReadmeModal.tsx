"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { GitHubIcon } from "./icons";
import type { Project } from "@/lib/types";
import {
  assembleLang,
  fetchReadme,
  parseRepoUrl,
  splitReadmeByLang,
  type ReadmeParts,
} from "@/lib/readme";

type Props = {
  project: Project;
  onClose: () => void;
};

/* Classes littérales par accent (scanner Tailwind) */
const dotStyles: Record<Project["accent"], string> = {
  coral: "bg-coral",
  violet: "bg-violet",
  cyan: "bg-cyan",
  mango: "bg-mango",
  rose: "bg-rose",
};

const linkStyles: Record<Project["accent"], string> = {
  coral: "prose-a:text-coral",
  violet: "prose-a:text-violet",
  cyan: "prose-a:text-cyan",
  mango: "prose-a:text-mango",
  rose: "prose-a:text-rose",
};

const LANGS = ["fr", "en"] as const;
type Lang = (typeof LANGS)[number];

export default function ProjectReadmeModal({ project, onClose }: Props) {
  const [parts, setParts] = useState<ReadmeParts | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "done">("loading");
  const [lang, setLang] = useState<Lang>("fr");
  const panelRef = useRef<HTMLDivElement>(null);

  // Fetch du README au montage (réinitialisé côté parent via `key`)
  useEffect(() => {
    let cancelled = false;
    const { owner, repo } = parseRepoUrl(project.repo);
    fetchReadme({ owner, repo })
      .then((raw) => {
        if (cancelled) return;
        setParts(splitReadmeByLang(raw));
        setStatus("done");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [project.repo]);

  // Verrouillage du scroll + fermeture Échap + focus initial
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const markdown = parts ? assembleLang(parts, lang) : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`README — ${project.title}`}
      onClick={onClose}
    >
      {/* Fond */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm dark:bg-black/70" aria-hidden />

      {/* Panneau */}
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-ink/10 bg-cream text-ink shadow-[8px_8px_0_0] outline-none dark:border-cream/15 dark:bg-ink-soft dark:text-cream"
      >
        {/* Liseré d'accent */}
        <div className={`h-1.5 shrink-0 ${dotStyles[project.accent]}`} aria-hidden />

        {/* En-tête */}
        <div className="flex min-w-0 items-center gap-3 border-b border-ink/10 px-5 py-4 dark:border-cream/15 sm:px-7">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotStyles[project.accent]}`}
            aria-hidden
          />
          <h2 className="truncate font-display text-sm font-bold uppercase tracking-wide">
            {project.title}
          </h2>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {/* Toggle FR / EN */}
            <div className="flex overflow-hidden rounded-full border border-ink/15 dark:border-cream/20">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-3 py-1.5 text-xs font-bold uppercase transition-colors ${
                    lang === l
                      ? "bg-ink text-cream dark:bg-cream dark:text-ink"
                      : "hover:opacity-70"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Lien GitHub (conservé) */}
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir ${project.title} sur GitHub`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink/15 hover:bg-ink hover:text-cream dark:border-cream/20 dark:hover:bg-cream dark:hover:text-ink transition-colors"
            >
              <GitHubIcon />
            </a>

            {/* Fermer */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink/15 text-lg font-bold leading-none hover:bg-ink hover:text-cream dark:border-cream/20 dark:hover:bg-cream dark:hover:text-ink transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
          {status === "loading" && (
            <div className="flex items-center justify-center py-20">
              <span
                className="h-9 w-9 animate-spin rounded-full border-2 border-ink/15 border-t-coral dark:border-cream/20"
                aria-label="Chargement du README…"
              />
            </div>
          )}

          {status === "error" && (
            <div className="py-16 text-center">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-coral">
                README indisponible
              </p>
              <p className="mt-2 text-sm opacity-70">
                Impossible de charger le contenu depuis GitHub.
              </p>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream hover:opacity-90 dark:bg-cream dark:text-ink"
              >
                <GitHubIcon />
                Ouvrir sur GitHub
              </a>
            </div>
          )}

          {status === "done" && parts && (
            <div
              className={`prose max-w-none dark:prose-invert prose-headings:font-display prose-headings:text-ink dark:prose-headings:text-cream ${linkStyles[project.accent]} prose-code:rounded prose-code:bg-ink/5 prose-code:px-1 prose-code:py-0.5 prose-code:text-[0.85em] prose-code:font-semibold before:prose-code:content-none after:prose-code:content-none dark:prose-code:bg-cream/10 prose-pre:border prose-pre:border-ink/10 prose-pre:bg-ink prose-pre:text-cream dark:prose-pre:bg-black/40`}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
