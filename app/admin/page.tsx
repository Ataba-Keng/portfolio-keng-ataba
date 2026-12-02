"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { PortfolioContent, Project, SkillGroup } from "@/lib/types";

const ADMIN_EMAIL = "atabakengpro@gmail.com";
const blankProject: Project = { title: "Nouveau projet", description: "", metric: "", stack: [], repo: "https://github.com/", accent: "violet" };
const blankGroup: SkillGroup = { title: "Nouveau groupe", accent: "violet", skills: [] };

type FieldProps = { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; type?: "text" | "password" };
function Field({ label, value, onChange, multiline = false, type = "text" }: FieldProps) {
  const common = "mt-1 w-full rounded-xl border-2 border-ink/10 bg-white/70 px-3 py-2 text-sm text-ink outline-none focus:border-coral dark:border-cream/15 dark:bg-ink-soft dark:text-cream";
  return <label className="block text-sm font-semibold"><span>{label}</span>{multiline ? <textarea rows={4} className={common} value={value} onChange={(e) => onChange(e.target.value)} /> : <input type={type} className={common} value={value} onChange={(e) => onChange(e.target.value)} />}</label>;
}

export default function AdminPage() {
  const [supabase] = useState(createClient);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [content, setContent] = useState<PortfolioContent | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserEmail(data.user?.email ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUserEmail(session?.user?.email ?? null));
    return () => listener.subscription.unsubscribe();
  }, [supabase.auth]);

  useEffect(() => {
    if (!userEmail) return;
    supabase.from("portfolio_content").select("content").eq("id", "default").single().then(({ data, error }) => {
      if (error) setMessage("Cette adresse n’est pas autorisée ou le contenu est indisponible.");
      else setContent(data.content as PortfolioContent);
    });
  }, [supabase, userEmail]);

  const update = (mutate: (draft: PortfolioContent) => void) => setContent((current) => {
    if (!current) return current;
    const draft = structuredClone(current);
    mutate(draft);
    return draft;
  });

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage("Cette adresse n’est pas autorisée à administrer le portfolio.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setMessage(error ? "Email ou mot de passe incorrect." : "");
  }

  async function resetPassword() {
    setMessage("");
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage("Utilise l’adresse administrateur autorisée.");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin` });
    setMessage(error ? error.message : "Un email de réinitialisation a été envoyé.");
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (newPassword.length < 8) {
      setMessage("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (newPassword !== newPasswordConfirmation) {
      setMessage("Les deux nouveaux mots de passe ne correspondent pas.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setMessage(error.message);
      return;
    }
    setPassword("");
    setNewPassword("");
    setNewPasswordConfirmation("");
    setMessage("Mot de passe mis à jour avec succès.");
  }

  async function save() {
    if (!content) return;
    setSaving(true);
    setMessage("");
    const { error } = await supabase.from("portfolio_content").upsert({ id: "default", content });
    setSaving(false);
    setMessage(error ? error.message : "Modifications publiées sur le site.");
  }

  if (!userEmail || !content) {
    return <main className="min-h-screen bg-cream px-5 py-20 text-ink dark:bg-ink dark:text-cream"><div className="mx-auto max-w-md rounded-3xl border-2 border-ink/10 bg-white/60 p-8 dark:border-cream/15 dark:bg-ink-soft/70"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Administration</p><h1 className="mt-3 font-display text-3xl font-extrabold">Gérer le portfolio<span className="text-coral">.</span></h1><p className="mt-4 text-sm leading-relaxed opacity-75">Connecte-toi avec ton adresse administrateur et ton mot de passe pour modifier le contenu publié.</p><form onSubmit={signIn} className="mt-8 space-y-4"><Field label="Email administrateur" value={email} onChange={setEmail} /><Field label="Mot de passe" type="password" value={password} onChange={setPassword} /><button className="w-full rounded-full bg-ink px-5 py-3 font-semibold text-cream hover:bg-coral dark:bg-cream dark:text-ink">Se connecter</button></form><button type="button" onClick={resetPassword} className="mt-4 text-sm font-semibold text-coral underline underline-offset-4">Mot de passe oublié ?</button>{message && <p className="mt-5 rounded-xl border border-coral/40 bg-coral/10 p-3 text-sm">{message}</p>}<Link href="/" className="mt-6 inline-block text-sm font-semibold text-coral">← Retour au portfolio</Link></div></main>;
  }

  return <main className="min-h-screen bg-cream px-5 py-10 text-ink dark:bg-ink dark:text-cream sm:px-8"><div className="mx-auto max-w-6xl"><header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">CMS Portfolio</p><h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">Modifier le site<span className="text-coral">.</span></h1></div><div className="flex gap-3"><Link href="/" className="rounded-full border-2 border-ink/15 px-4 py-2 text-sm font-semibold dark:border-cream/20">Voir le site</Link><button onClick={() => supabase.auth.signOut()} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream dark:bg-cream dark:text-ink">Déconnexion</button></div></header>
      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border-2 border-coral/30 bg-coral/10 p-4"><p className="text-sm">Connecté en tant que <strong>{userEmail}</strong>. Les modifications sont publiques après enregistrement.</p><button onClick={save} disabled={saving} className="shrink-0 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-cream disabled:opacity-50">{saving ? "Publication…" : "Publier"}</button></div>
      {message && <p className="mt-4 rounded-xl border border-cyan/40 bg-cyan/10 p-3 text-sm">{message}</p>}
      <EditorCard title="Sécurité du compte"><form onSubmit={changePassword} className="grid gap-4 md:grid-cols-3 md:items-end"><Field label="Nouveau mot de passe" type="password" value={newPassword} onChange={setNewPassword} /><Field label="Confirmer le mot de passe" type="password" value={newPasswordConfirmation} onChange={setNewPasswordConfirmation} /><button className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream hover:bg-coral dark:bg-cream dark:text-ink">Changer le mot de passe</button></form><p className="mt-3 text-xs opacity-65">Minimum 8 caractères. Le mot de passe est transmis directement à Supabase et n’est pas sauvegardé dans le code.</p></EditorCard>
      <EditorCard title="Texte principal du hero"><div className="space-y-4"><Field label="Badge / positionnement" value={content.hero.eyebrow} onChange={(v) => update((d) => { d.hero.eyebrow = v; })} /><Field label="Titre principal" value={content.hero.title} onChange={(v) => update((d) => { d.hero.title = v; })} /><Field label="Texte d’introduction" value={content.hero.description} multiline onChange={(v) => update((d) => { d.hero.description = v; })} /></div></EditorCard>
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <EditorCard title="Statistiques du hero"><div className="space-y-4">{content.hero.stats.map((stat, i) => <div key={i} className="grid gap-3 rounded-2xl border border-ink/10 p-4 dark:border-cream/15 sm:grid-cols-[0.4fr_1fr_auto]"><Field label="Valeur" value={stat.value} onChange={(v) => update((d) => { d.hero.stats[i].value = v; })} /><Field label="Libellé" value={stat.label} onChange={(v) => update((d) => { d.hero.stats[i].label = v; })} /><button onClick={() => update((d) => { d.hero.stats.splice(i, 1); })} className="self-end rounded-full border border-coral px-3 py-2 text-xs font-bold text-coral">Supprimer</button></div>)}<button onClick={() => update((d) => { d.hero.stats.push({ value: "", label: "" }); })} className="text-sm font-bold text-coral">+ Ajouter une statistique</button></div></EditorCard>
        <EditorCard title="Coordonnées"><div className="space-y-4"><Field label="Email" value={content.socials.email} onChange={(v) => update((d) => { d.socials.email = v; })} /><Field label="GitHub" value={content.socials.github} onChange={(v) => update((d) => { d.socials.github = v; })} /><Field label="LinkedIn" value={content.socials.linkedin} onChange={(v) => update((d) => { d.socials.linkedin = v; })} /><Field label="Téléphone" value={content.socials.phone} onChange={(v) => update((d) => { d.socials.phone = v; })} /></div></EditorCard>
      </section>
      <EditorCard title="Paragraphes À propos"><div className="space-y-4">{content.about.paragraphs.map((paragraph, i) => <div key={i} className="flex gap-3"><Field label={`Paragraphe ${i + 1}`} value={paragraph} multiline onChange={(v) => update((d) => { d.about.paragraphs[i] = v; })} /><button onClick={() => update((d) => { d.about.paragraphs.splice(i, 1); })} className="mt-6 shrink-0 rounded-full border border-coral px-3 py-2 text-xs font-bold text-coral">Supprimer</button></div>)}<button onClick={() => update((d) => { d.about.paragraphs.push(""); })} className="text-sm font-bold text-coral">+ Ajouter un paragraphe</button></div></EditorCard>
      <EditorCard title="Parcours professionnel"><div className="space-y-4">{content.about.timeline.map((item, i) => <div key={i} className="space-y-3 rounded-2xl border border-ink/10 p-4 dark:border-cream/15"><div className="grid gap-3 sm:grid-cols-2"><Field label="Période" value={item.period} onChange={(v) => update((d) => { d.about.timeline[i].period = v; })} /><Field label="Poste" value={item.role} onChange={(v) => update((d) => { d.about.timeline[i].role = v; })} /></div><Field label="Description" value={item.detail} multiline onChange={(v) => update((d) => { d.about.timeline[i].detail = v; })} /><button onClick={() => update((d) => { d.about.timeline.splice(i, 1); })} className="text-xs font-bold text-coral">Supprimer cette expérience</button></div>)}<button onClick={() => update((d) => { d.about.timeline.push({ period: "", role: "", detail: "" }); })} className="text-sm font-bold text-coral">+ Ajouter une expérience</button></div></EditorCard>
      <EditorCard title="Compétences"><div className="grid gap-4 md:grid-cols-3">{content.skillGroups.map((group, i) => <div key={i} className="rounded-2xl border border-ink/10 p-4 dark:border-cream/15"><Field label="Groupe" value={group.title} onChange={(v) => update((d) => { d.skillGroups[i].title = v; })} /><label className="mt-3 block text-sm font-semibold">Accent<select className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white/70 px-3 py-2 text-sm dark:border-cream/15 dark:bg-ink-soft" value={group.accent} onChange={(e) => update((d) => { d.skillGroups[i].accent = e.target.value as SkillGroup["accent"]; })}><option value="coral">Corail</option><option value="violet">Violet</option><option value="cyan">Cyan</option></select></label><div className="mt-3 flex flex-wrap gap-2">{group.skills.map((skill, j) => <span key={j} className="flex items-center gap-1 rounded-full border px-2 py-1 text-xs">{skill}<button onClick={() => update((d) => { d.skillGroups[i].skills.splice(j, 1); })} aria-label={`Supprimer ${skill}`}>×</button></span>)}</div><button onClick={() => { const skill = window.prompt("Nom de la compétence"); if (skill?.trim()) update((d) => { d.skillGroups[i].skills.push(skill.trim()); }); }} className="mt-4 text-xs font-bold text-coral">+ Ajouter une compétence</button><button onClick={() => update((d) => { d.skillGroups.splice(i, 1); })} className="mt-3 block text-xs font-bold text-coral">Supprimer le groupe</button></div>)}</div><button onClick={() => update((d) => { d.skillGroups.push(structuredClone(blankGroup)); })} className="mt-4 text-sm font-bold text-coral">+ Ajouter un groupe</button></EditorCard>
      <EditorCard title={`Projets (${content.projects.length})`}><div className="space-y-5">{content.projects.map((project, i) => <div key={i} className="space-y-3 rounded-2xl border border-ink/10 p-4 dark:border-cream/15"><div className="grid gap-3 sm:grid-cols-2"><Field label="Titre" value={project.title} onChange={(v) => update((d) => { d.projects[i].title = v; })} /><Field label="Dépôt GitHub" value={project.repo} onChange={(v) => update((d) => { d.projects[i].repo = v; })} /></div><Field label="Description" value={project.description} multiline onChange={(v) => update((d) => { d.projects[i].description = v; })} /><div className="grid gap-3 sm:grid-cols-[1fr_0.4fr]"><Field label="Résultat / métrique" value={project.metric} onChange={(v) => update((d) => { d.projects[i].metric = v; })} /><label className="block text-sm font-semibold">Accent<select className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white/70 px-3 py-2 text-sm dark:border-cream/15 dark:bg-ink-soft" value={project.accent} onChange={(e) => update((d) => { d.projects[i].accent = e.target.value as Project["accent"]; })}><option value="coral">Corail</option><option value="violet">Violet</option><option value="cyan">Cyan</option><option value="mango">Mango</option><option value="rose">Rose</option></select></label></div><Field label="Technologies (séparées par des virgules)" value={project.stack.join(", ")} onChange={(v) => update((d) => { d.projects[i].stack = v.split(",").map((item) => item.trim()).filter(Boolean); })} /><button onClick={() => update((d) => { d.projects.splice(i, 1); })} className="text-xs font-bold text-coral">Supprimer ce projet</button></div>)}<button onClick={() => update((d) => { d.projects.unshift(structuredClone(blankProject)); })} className="text-sm font-bold text-coral">+ Ajouter un projet</button></div></EditorCard>
    </div></main>;
}

function EditorCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-6 rounded-3xl border-2 border-ink/10 bg-white/50 p-5 dark:border-cream/15 dark:bg-ink-soft/60 sm:p-7"><h2 className="font-display text-xl font-bold">{title}<span className="text-coral">.</span></h2><div className="mt-5">{children}</div></section>;
}
