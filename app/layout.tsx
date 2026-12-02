import type { Metadata } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://keng-ataba-portfolio.vercel.app"),
  title: {
    default: "Kéng Ataba — ML & Data Engineer freelance",
    template: "%s | Kéng Ataba",
  },
  description:
    "ML & Data Engineer freelance à Casablanca. Pipelines de données (AWS, Spark, Airflow, dbt, Kafka) et modèles ML en production, de l'ingestion au déploiement conteneurisé.",
  keywords: ["ML Engineer", "Machine Learning", "Data Engineer", "freelance", "Casablanca", "Maroc", "AWS", "Spark", "Airflow", "MLOps"],
  authors: [{ name: "Kéng Ataba" }],
  creator: "Kéng Ataba",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Kéng Ataba — ML & Data Engineer",
    title: "Kéng Ataba — ML & Data Engineer freelance",
    description: "Pipelines data et modèles de Machine Learning en production, de l'ingestion au déploiement.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Kéng Ataba — ML & Data Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kéng Ataba — ML & Data Engineer freelance",
    description: "Pipelines data et modèles de Machine Learning en production.",
    images: ["/og-image.svg"],
  },
  robots: { index: true, follow: true },
};

// Applique le thème avant le premier rendu pour éviter le flash
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${unbounded.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink dark:bg-ink dark:text-cream transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
