import type { Metadata } from "next";
import StartupFrench from "../../components/StartupFrench";

export const metadata: Metadata = {
  title: "Marketing Studio | Gestion marketing professionnelle pour les PME",
  description: "Système logiciel B2B en développement : recherche, connaissances marketing interconnectées, stratégie, planification et pilotage professionnel pour les PME.",
  alternates: {
    canonical: "https://vshashkov.ru/fr/startup-next",
    languages: {
      fr: "https://vshashkov.ru/fr/startup-next",
      en: "https://vshashkov.ru/en/startup-next",
      es: "https://vshashkov.ru/es/startup-next",
      ru: "https://vshashkov.ru/ru/startup-next",
    },
  },
  openGraph: {
    title: "Marketing Studio | Gestion marketing professionnelle pour les PME",
    description: "Recherche, connaissances marketing, stratégie, planification et pilotage au sein d’un système en développement.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function FrenchStartupPage() {
  return <StartupFrench />;
}
