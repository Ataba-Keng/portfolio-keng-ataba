export type Project = {
  title: string;
  description: string;
  metric: string;
  stack: string[];
  repo: string;
  accent: "coral" | "violet" | "cyan" | "mango" | "rose";
};

export const projects: Project[] = [
  {
    title: "FinAgent — Agent RAG financier",
    description:
      "Pipeline RAG bout-en-bout pour interroger des documents comptables denses en langage naturel : parsing PDF avec LlamaParse, vectorisation ChromaDB, génération via LangChain et un LLM. Évaluations formalisées et déploiement conteneurisé.",
    metric: "Réponses strictement ancrées au contexte récupéré — 0 hallucination mesurée",
    stack: ["LangChain", "ChromaDB", "LlamaParse", "Docker", "Python"],
    repo: "https://github.com/Ataba-Keng/FinAgent",
    accent: "violet",
  },
  {
    title: "Stock Market Pipeline — Lambda Architecture",
    description:
      "Pipeline complet combinant traitement temps réel (Speed Layer) et batch (Batch Layer) sur des flux Yahoo Finance : Kafka, Spark Structured Streaming, orchestration Airflow, stockage MinIO.",
    metric: "Latence < 2 s/message · Parquet : fichiers 60 % plus légers qu'en CSV",
    stack: ["Kafka", "Spark Streaming", "Airflow", "MinIO", "Docker"],
    repo: "https://github.com/Ataba-Keng/Stock-Market-Data-Pipeline-Lambda-Architecture-",
    accent: "coral",
  },
  {
    title: "Pipeline ELT serverless AWS + dbt",
    description:
      "Data Lakehouse sur AWS : ingestion Python vers S3, modélisation SQL sans serveur avec Athena et dbt, dashboard Streamlit avec monitoring en temps réel.",
    metric: "99,8 % de fiabilité pipeline · latence batch < 5 s · anomalie détectée en < 5 min",
    stack: ["AWS S3", "Glue", "Athena", "dbt", "Streamlit"],
    repo: "https://github.com/Ataba-Keng/AWS-Serverless-Crypto-Pipeline-Dashboard",
    accent: "cyan",
  },
  {
    title: "Détection d'intrusions réseau (IDS)",
    description:
      "Réseaux de neurones MLP et CNN entraînés sur du trafic capturé avec Wireshark, à partir de 40+ features statistiques, pour classifier les comportements malveillants.",
    metric: "98 % de précision en classification",
    stack: ["TensorFlow", "CNN", "MLP", "scikit-learn", "Wireshark"],
    repo: "https://github.com/Ataba-Keng/Pr-diction-d-intrusions-dans-un-r-seau-IDS-",
    accent: "rose",
  },
  {
    title: "Prédiction de l'indice MASI",
    description:
      "Modèle Random Forest pour anticiper les tendances boursières de la place de Casablanca : feature engineering sur 5 ans de données financières, backtesting et cross-validation.",
    metric: "Zéro data leakage — protocole de validation stricte",
    stack: ["Python", "scikit-learn", "Random Forest", "Seaborn"],
    repo: "https://github.com/Ataba-Keng/Prediction-du-prix-de-l-indice-MASI",
    accent: "mango",
  },
  {
    title: "Serverless ELT — DuckDB + dbt",
    description:
      "Stack ELT 100 % serverless tenue sur une seule machine : ingestion de mock data (pandas + faker) dans DuckDB, transformation SQL modulaire avec dbt Core et tests de qualité intégrés — zéro serveur, zéro Docker.",
    metric: "Pipeline complet via python pipeline.py — économe en RAM",
    stack: ["Python", "DuckDB", "dbt Core", "pandas", "faker"],
    repo: "https://github.com/Ataba-Keng/Serverless-ELT-Pipeline-DuckDB-dbt-",
    accent: "cyan",
  },
  {
    title: "PipelineMeteo — ETL Open-Meteo → DuckDB",
    description:
      "Pipeline ETL modulaire (extract / transform / load) qui automatise la récupération de données météo horaires via l'API Open-Meteo (cache + retries), leur nettoyage pandas et leur chargement analytique dans DuckDB.",
    metric: "Données requêtables en SQL — reproductible d'un python pipeline.py",
    stack: ["Python", "DuckDB", "pandas", "Open-Meteo", "requests_cache"],
    repo: "https://github.com/Ataba-Keng/PipelineMeteo",
    accent: "mango",
  },
  {
    title: "dbt-duckdb_project — Modélisation dbt",
    description:
      "Couche de transformation dbt Core (niveau staging) sur DuckDB : sources déclarées et testées, modèles de staging nettoyés et typés en SQL modulaire, assertions d'unicité et de non-nullité, documentation générée en artefacts.",
    metric: "Modèles staging testés & documentés — workflow dbt complet",
    stack: ["dbt Core", "DuckDB", "SQL"],
    repo: "https://github.com/Ataba-Keng/dbt-duckdb_project",
    accent: "violet",
  },
  {
    title: "Prédiction tumorale (PFE) — CatBoost en production",
    description:
      "Projet de fin d'études : prédiction du pronostic histologique (3 classes) sur des données d'anatomo-pathologie. Benchmark de 5 familles de modèles, optimisation CatBoost, puis déploiement de bout en bout — API FastAPI, application Streamlit et image Docker.",
    metric: "Du notebook à la prod : modèle → API FastAPI → Docker",
    stack: ["CatBoost", "XGBoost", "FastAPI", "Streamlit", "Docker"],
    repo: "https://github.com/Ataba-Keng/Aplication-pour-la-prediction-du-cancer-de-sein",
    accent: "rose",
  },
  {
    title: "catboost — Benchmark de gradient boosting",
    description:
      "Notebooks d'expérimentation comparant XGBoost, LightGBM et CatBoost sur une classification histologique (3 classes de pronostic) : EDA et prétraitement, benchmark comparatif, optimisation d'hyperparamètres et rapports de classification.",
    metric: "≈ 97 % d'accuracy pondérée — CatBoost optimisé",
    stack: ["CatBoost", "XGBoost", "LightGBM", "scikit-learn", "pandas"],
    repo: "https://github.com/Ataba-Keng/catboost",
    accent: "coral",
  },
  {
    title: "AnalyseApp — EDA pratiques d'hygiène des PME",
    description:
      "Application Streamlit d'analyse exploratoire d'une enquête terrain : statistiques descriptives avec intervalles de confiance (binomiale, scipy), obstacles et formations analysés, comparaisons inter-entreprises, scores composés et visualisations Plotly.",
    metric: "6 sections d'analyse — proportions fiabilisées par des IC statistiques",
    stack: ["Python", "Streamlit", "Plotly", "pandas", "scipy"],
    repo: "https://github.com/Ataba-Keng/AnalyseApp",
    accent: "mango",
  },
  {
    title: "Web EDA Hygiène PME — 9 indicateurs",
    description:
      "Tableau de bord Streamlit (interface française) évaluant les pratiques d'hygiène des PME sur 9 indicateurs (BPH, BPF, HACCP…) : chargement maîtrisé des données, IC statistiques, analyses croisées (formations, obstacles) et graphiques Plotly à code couleur sémantique.",
    metric: "9 indicateurs d'hygiène · navigation par sections · code modulaire",
    stack: ["Python", "Streamlit", "Plotly", "pandas", "scipy"],
    repo: "https://github.com/Ataba-Keng/Application-web-pour-l-analyse-Exploratoire-des-Donn-es-d-Hygi-ne-des-PME",
    accent: "cyan",
  },
];

export const skillGroups = [
  {
    title: "Data Engineering",
    accent: "coral",
    skills: [
      "Python",
      "SQL",
      "Apache Spark (PySpark)",
      "Apache Airflow",
      "dbt",
      "Kafka",
      "DuckDB",
      "Hive",
      "PostgreSQL",
      "MongoDB",
      "MinIO",
    ],
  },
  {
    title: "ML & Deep Learning",
    accent: "violet",
    skills: [
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "CatBoost",
      "XGBoost",
      "CNN / MLP",
      "LSTM / GRU / TFT",
      "NLP",
      "LangChain",
      "ChromaDB",
    ],
  },
  {
    title: "MLOps & Cloud",
    accent: "cyan",
    skills: [
      "AWS (S3, Glue, Athena, Lambda)",
      "GCP (BigQuery)",
      "Terraform",
      "Docker",
      "GitHub Actions (CI/CD)",
      "Flask",
      "Streamlit",
      "Prometheus",
      "Grafana",
    ],
  },
] as const;

export const marqueeItems = [
  "Python",
  "AWS",
  "Apache Spark",
  "Airflow",
  "dbt",
  "Kafka",
  "LangChain",
  "ChromaDB",
  "Docker",
  "Terraform",
  "TensorFlow",
  "PostgreSQL",
];

export const socials = {
  email: "kengataba@yahoo.com",
  github: "https://github.com/Ataba-Keng",
  linkedin: "https://www.linkedin.com/in/k%C3%A9ng-ataba",
  phone: "+212 659 904 264",
};
