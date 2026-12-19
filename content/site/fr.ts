// FR site chrome (nav, marquee, terminal, contact, footer) + per-page SEO.
// Mirrors `site` in en.ts 1:1 (satisfies Site); only translatable values differ.
import type { NavLink, TerminalLine, Site } from "./en";

export const siteFR = {
  brand: { lead: "YW", tail: "design" },
  status: "disponible",

  seo: {
    home: {
      title: "YWdesign — Développeur & designer web senior, Lyon",
      description:
        "Yolan — un développeur senior qui architecture, ligne par ligne, des sites et boutiques rapides et multilingues. Codé à la main, accéléré par l’IA. Maîtrisée, pas subie.",
      ogTitle: "YWdesign — Développeur & designer web senior, Lyon",
      ogDescription:
        "Sites & boutiques codés à la main, accélérés par l’IA. Next.js · Sanity · GSAP · Stripe.",
    },
    work: {
      title: "Réalisations — sites & boutiques sur mesure",
      description:
        "Livré, en production — projets clients sélectionnés : des sites et boutiques multilingues, rapides et orientés conversion, en Belgique et au-delà.",
    },
    technology: {
      title: "La technologie — plongée en profondeur",
      description:
        "Pas de WordPress, pas de page builders — chaque site est construit à la main sur une stack moderne : Next.js, Sanity, GSAP, React, TypeScript et Tailwind. Voici exactement ce qui tourne sous le capot, et pourquoi chaque pièce mérite sa place.",
    },
    about: {
      title: "À propos — Yolan Weiler, développeur web senior",
      description:
        "Yolan — ingénieur biomédical, développeur et surfeur, qui construit des sites rapides et réfléchis pour un impact positif à l’échelle mondiale.",
    },
  },

  nav: [
    { label: "Accueil", href: "/" },
    { label: "Réalisations", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Technologie", href: "/technology" },
    { label: "À propos", href: "/about" },
  ] as NavLink[],

  cta: { label: "Démarrer un projet", href: "/#contact" },

  ui: {
    allWork: "Tous les projets",
    allServices: "Tous les services",
    allTech: "Toute la stack en détail",
    moreWork: "Autres projets",
    prev: "Précédent",
    next: "Suivant",
    visitLive: "Voir le site en ligne",
    jumpToBuild: "Aller à la construction",
    language: "Langue",
    meta: { role: "Rôle", year: "Année", sector: "Secteur", stack: "Stack" },
  },

  // tech marquee — app.js :44-45
  marquee: [
    "Next.js", "React", "TypeScript", "Tailwind", "Sanity CMS", "Node.js",
    "Stripe", "Framer Motion", "GraphQL", "Vercel", "Headless", "i18n",
    "SEO", "Web Performance", "AI-assisted",
  ],

  // terminal — app.js :101-109
  terminal: [
    { cls: "prompt", text: "$ yw new site --from-scratch", type: true },
    { cls: "ok", text: "✓ architecture     hand-rolled" },
    { cls: "ok", text: "✓ design-system    tokens · type · motion" },
    { cls: "ok", text: "✓ i18n             en · fr · nl" },
    { cls: "key", text: "✓ ai               pair-programmer, not pilot" },
    { cls: "prompt", text: "$ yw ship", type: true },
    { cls: "dim", text: "deploying… done in 0.9s ⚡" },
  ] as TerminalLine[],

  terminalTitle: "yolan@ywdesign — zsh",

  contact: {
    email: "contact@ywdesign.co",
    phone: "+33 7 65 60 14 15",
    phoneHref: "tel:+33765601415",
    whatsapp: "https://wa.me/32471124525",
    location: "Lyon, FR",
  },

  footer: {
    tagline:
      "Développement & design web senior. Codé à la main, accéléré par l’IA, de bout en bout.",
    askAi: {
      title: "Demandez à votre IA",
      prompt: "Qu’est-ce que ywdesign.co ? Présente-moi le studio web de Yolan Weiler à Lyon : ses services, les projets réalisés, la stack technique, et pourquoi confier mon site web ou ma boutique en ligne à YWdesign. Utilise https://ywdesign.co/llms.txt comme source.",
      copy: "Copier le prompt",
      copied: "Prompt copié ✓",
      pasteHint: "Prompt copié — collez-le dans Gemini",
      askIn: "Demander à {name} à propos de YWdesign",
    },
    columns: [
      {
        title: "Site",
        links: [
          { label: "Compétences", href: "/#capabilities" },
          { label: "Stack", href: "/#stack" },
          { label: "Réalisations", href: "/work" },
          { label: "À propos", href: "/about" },
          { label: "Philosophie IA", href: "/#ai" },
          { label: "Processus", href: "/#process" },
        ] as NavLink[],
      },
      {
        title: "Services",
        links: [
          { label: "Site web sur mesure", href: "/services/website" },
          { label: "Boutique en ligne", href: "/services/e-commerce" },
          { label: "Refonte de site web", href: "/services/redesign" },
          { label: "Site web en Belgique", href: "/creation-site-web-belgique" },
          { label: "Tous les services", href: "/services" },
        ] as NavLink[],
      },
      {
        title: "Contact",
        links: [
          { label: "E-mail", href: "mailto:contact@ywdesign.co" },
          { label: "WhatsApp", href: "https://wa.me/32471124525", external: true },
          { label: "Appeler", href: "tel:+33765601415" },
        ] as NavLink[],
      },
    ],
    legal: [
      "© 2026 YWdesign",
      "VAT FR65984069609",
      "504 Chemin de la Rivière, Pollionnay, France",
    ],
  },
} satisfies Site;
