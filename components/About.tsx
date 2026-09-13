import Reveal from "./Reveal";

const timeline = [
  {
    period: "Fév. 2025 — aujourd'hui",
    role: "Ingénieur ML & Data — Freelance",
    detail:
      "Data Lake AWS S3 architecture via Terraform (gouvernance Bronze/Silver, −20 % de coûts, RGPD pour 15+ équipes). Pipelines d'ingestion Python sur REST APIs : 50 000+ transactions financières/jour, 99,8 % de disponibilité, zéro perte de données. Pipelines dbt : latence analytique −35 %, reporting temps réel pour 20+ analystes BI.",
  },
  {
    period: "Mars — Juil. 2024",
    role: "Ingénieur ML (PFE) — ENSIAS, Rabat",
    detail:
      "Pipeline ETL bout-en-bout sur 400+ dossiers médicaux (Airflow, Docker). Modèle CatBoost entraîné : 85 % de précision (+12 points vs baseline), API Flask conteneurisée pour le scoring, < 100 ms de temps de réponse.",
  },
  {
    period: "Juil. — Sep. 2023",
    role: "Data Scientist (Stage) — ISGA, Marrakech",
    detail:
      "Pipeline NLP complet : 90 % de F1-score sur corpus de production. Extraction automatisée de 1 000+ documents/jour, prétraitement −65 %. Trois dashboards Streamlit adoptés comme outil de reporting principal.",
  },
];

export default function About() {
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
              <p>
                Ingénieur ML &amp; Data freelance basé à Casablanca. J&apos;ai un
                Bac+5 en IA &amp; Big Data (ISGA Marrakech, 2019-2024) et deux ans
                d&apos;expérience où mes modèles et mes pipelines ont tourné en
                production, avec des métriques pour le prouver.
              </p>
              <p>
                Je construis la chaîne complète : ingestion (REST APIs, Kafka),
                orchestration (Airflow), transformation (dbt, Spark), stockage
                (S3, MinIO, PostgreSQL) — puis la couche ML par-dessus, de
                l&apos;entraînement au déploiement conteneurisé.
              </p>
              <p>
                Mon approche est orientée production : des métriques propres et
                vérifiées (pas de data leakage, pas de sur-apprentissage
                maquillé), des pipelines qui tiennent, et chaque projet
                documenté pour montrer la démarche.
              </p>
              <p className="font-semibold">
                Disponible immédiatement pour des missions freelance.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {timeline.map((item, i) => (
              <Reveal key={item.role} delay={150 + i * 100}>
                <article className="group rounded-2xl border-2 border-ink/10 dark:border-cream/15 bg-white/50 dark:bg-ink-soft/60 p-5 hover:border-violet hover:-translate-y-1 hover:shadow-[6px_6px_0_0] hover:shadow-violet/30 transition-all duration-300">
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
