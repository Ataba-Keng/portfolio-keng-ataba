import { projects, skillGroups, socials } from "@/lib/data";
import type { PortfolioContent } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

const fallback: PortfolioContent = {
  hero: {
    stats: [
      { value: "50 000+", label: "transactions/jour ingérées" },
      { value: "99,8 %", label: "disponibilité en production" },
      { value: "−20 %", label: "coûts de stockage cloud" },
      { value: "85 %", label: "précision modèle médical" },
    ],
  },
  about: {
    timeline: [
      { period: "Fév. 2025 — aujourd’hui", role: "Ingénieur ML & Data — Freelance", detail: "Data Lake AWS S3 architecture via Terraform (gouvernance Bronze/Silver, −20 % de coûts, RGPD pour 15+ équipes). Pipelines d’ingestion Python sur REST APIs : 50 000+ transactions financières/jour, 99,8 % de disponibilité, zéro perte de données. Pipelines dbt : latence analytique −35 %, reporting temps réel pour 20+ analystes BI." },
      { period: "Mars — Juil. 2024", role: "Ingénieur ML (PFE) — ENSIAS, Rabat", detail: "Pipeline ETL bout-en-bout sur 400+ dossiers médicaux (Airflow, Docker). Modèle CatBoost entraîné : 85 % de précision (+12 points vs baseline), API Flask conteneurisée pour le scoring, < 100 ms de temps de réponse." },
      { period: "Juil. — Sep. 2023", role: "Data Scientist (Stage) — ISGA, Marrakech", detail: "Pipeline NLP complet : 90 % de F1-score sur corpus de production. Extraction automatisée de 1 000+ documents/jour, prétraitement −65 %. Trois dashboards Streamlit adoptés comme outil de reporting principal." },
    ],
  },
  projects,
  skillGroups: [...skillGroups].map((group) => ({ ...group, skills: [...group.skills] })),
  socials,
};

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return fallback;
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("portfolio_content")
      .select("content")
      .eq("id", "default")
      .maybeSingle();
    return (data?.content as PortfolioContent | null) ?? fallback;
  } catch {
    return fallback;
  }
}
