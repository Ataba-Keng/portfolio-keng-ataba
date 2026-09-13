export type RepoRef = {
  owner: string;
  repo: string;
};

export type ReadmeParts = {
  header: string;
  fr: string;
  en: string;
  quickstart: string;
};

/**
 * Extrait { owner, repo } d'une URL GitHub du type https://github.com/{owner}/{repo}
 */
export function parseRepoUrl(url: string): RepoRef {
  const parts = url.split("/").filter(Boolean);
  const repo = parts.pop() ?? "";
  const owner = parts.pop() ?? "";
  return { owner, repo };
}

/**
 * Récupère le contenu brut du README (auto-localise README* quelle que soit
 * la casse ou la branche par défaut) via l'API GitHub. Non exporté vers le
 * serveur : fetch côté client uniquement.
 */
export async function fetchReadme({ owner, repo }: RepoRef): Promise<string> {
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`,
    { headers: { Accept: "application/vnd.github.raw+json" } }
  );
  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status}`);
  }
  return res.text();
}

/**
 * Découpe un README bilingue (format FR/EN) en blocs classés.
 * Les blocs sont délimités par des `---`. Classification par marqueur
 * (🇫🇷 français, 🇬🇧 english, Démarrage/Quick start) ; le reste est le header
 * (titre + intro commune aux deux langues).
 * Fallback : README non bilingue → tout retourné dans `header`.
 */
export function splitReadmeByLang(raw: string): ReadmeParts {
  const blocks = raw
    .split(/\n---+\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const header: string[] = [];
  let fr = "";
  let en = "";
  const quickstart: string[] = [];

  for (const block of blocks) {
    if (/🇫🇷|Français\b/i.test(block)) {
      fr = block;
    } else if (/🇬🇧|English\b/i.test(block)) {
      en = block;
    } else if (/Démarrage|Quick start/i.test(block)) {
      quickstart.push(block);
    } else {
      header.push(block);
    }
  }

  if (!fr && !en) {
    return { header: raw, fr: "", en: "", quickstart: "" };
  }

  return {
    header: header.join("\n\n"),
    fr,
    en,
    quickstart: quickstart.join("\n\n"),
  };
}

/**
 * Reconstruit le markdown pour une langue donnée = header + section + quickstart.
 * `fr`/`en` vides quand le README n'est pas bilingue → header seul.
 */
export function assembleLang(parts: ReadmeParts, lang: "fr" | "en"): string {
  const section = lang === "fr" ? parts.fr : parts.en;
  return [parts.header, section, parts.quickstart].filter(Boolean).join("\n\n---\n\n");
}