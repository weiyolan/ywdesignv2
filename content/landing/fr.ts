// Geo landing page copy — FR source of truth (nl.ts mirrors it, `satisfies Landing`).
// Every claim here must stay provable on the site: the cases are real Belgian
// client projects (content/work), and the FAQ matches the service pages.
import type { Seg } from "@/content/home";
import type { Faq, ServicePoint } from "@/content/services";

export type Landing = {
  seo: { title: string; description: string };
  crumb: string; // breadcrumb + schema name
  hero: { eyebrow: string; h1: Seg[][]; sub: string };
  labels: { points: string; cases: string; services: string; faq: string };
  points: ServicePoint[];
  cases: { slug: string; note: string }[]; // work slugs + where/what, for local proof
  faq: Faq[];
};

export const belgiumFR = {
  seo: {
    title: "Création de site web en Belgique — FR · NL · EN",
    description:
      "Création de sites web et boutiques en ligne sur mesure pour la Belgique : codés à la main, bilingues ou trilingues FR · NL · EN, rapides et optimisés pour Google. Réalisations à Anvers et Bruxelles.",
  },
  crumb: "Création de site web en Belgique",
  hero: {
    eyebrow: "Création de site web · Belgique",
    h1: [[{ t: "Votre site web," }], [{ t: "pensé pour la " }, { t: "Belgique", accent: true, scramble: true }, { t: "." }]],
    sub: "Un site ou une boutique codé à la main, en français, en néerlandais et en anglais — chaque langue avec ses propres URLs et son propre référencement. La majorité de mes réalisations en production sont belges.",
  },
  labels: {
    points: "Pourquoi ça marche en Belgique",
    cases: "Projets belges, en production",
    services: "Ce que je construis",
    faq: "Questions",
  },
  points: [
    { h: "Vraiment multilingue", p: "FR, NL et EN rédigés et structurés séparément : URLs dédiées, hreflang et métadonnées par langue, pour être trouvé en Flandre, à Bruxelles et en Wallonie — pas un widget de traduction automatique." },
    { h: "Un interlocuteur qui parle votre langue", p: "Ingénieur formé à la KU Leuven, je travaille en français, en néerlandais ou en anglais — en visio, par e-mail ou sur WhatsApp, avec un numéro belge." },
    { h: "Des références belges", p: "Agence événementielle à Anvers, photographe argentique entre Anvers et Bruxelles, retraites de yoga : des sites belges déjà en ligne, que vous pouvez visiter." },
    { h: "Rapide et trouvé sur Google", p: "Pages statiques, images optimisées et données structurées dès le premier jour — des scores Lighthouse au top et un site visible sur Google.be." },
  ],
  cases: [
    { slug: "bermuda", note: "Anvers · NL · EN" },
    { slug: "analoog", note: "Anvers & Bruxelles · NL · EN · FR" },
    { slug: "milo", note: "Photographe belge · EN · NL · FR" },
    { slug: "yoga", note: "Belgique · bilingue" },
  ],
  faq: [
    { q: "Vous êtes basé près de Lyon : travaillez-vous avec des clients belges ?", a: "Oui — la majorité de mes projets en production sont belges (Anvers, Bruxelles et au-delà). Tout le projet se fait à distance : appel de découverte, ateliers en visio, suivi par e-mail ou WhatsApp." },
    { q: "Pouvez-vous créer un site en français et en néerlandais ?", a: "Oui. Chaque langue (FR, NL, EN ou toute combinaison) a ses propres URLs, son contenu et ses métadonnées, reliés par hreflang pour que Google affiche la bonne version à chaque visiteur." },
    { q: "Combien coûte un site web ?", a: "Chaque site fait l’objet d’un devis à prix fixe après un appel de découverte gratuit — vous connaissez le coût total avant le début des travaux." },
    { q: "Combien de temps pour créer un site sur mesure ?", a: "La plupart des sites vitrines ou d’entreprise demandent 4 à 8 semaines entre la découverte et la mise en ligne ; comptez 6 à 10 semaines pour une boutique en ligne." },
    { q: "Pourrai-je modifier le site moi-même ?", a: "Oui. Les contenus vivent dans un CMS headless (Sanity) : vous modifiez textes, images et pages vous-même, dans chaque langue." },
  ],
} satisfies Landing;
