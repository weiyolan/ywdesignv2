// NL mirror of fr.ts (same shape, `satisfies Landing`).
import type { Landing } from "./fr";

export const belgiumNL = {
  seo: {
    title: "Website laten maken in België — NL · FR · EN",
    description:
      "Een website of webshop op maat laten maken in België: met de hand geschreven, twee- of drietalig NL · FR · EN, snel en vindbaar in Google. Projecten in Antwerpen en Brussel.",
  },
  crumb: "Website laten maken in België",
  hero: {
    eyebrow: "Website laten maken · België",
    h1: [[{ t: "Jouw website," }], [{ t: "gebouwd voor " }, { t: "België", accent: true, scramble: true }, { t: "." }]],
    sub: "Een website of webshop, met de hand geschreven in het Nederlands, Frans en Engels — elke taal met eigen URLs en eigen SEO. Het merendeel van mijn opgeleverde projecten is Belgisch.",
  },
  labels: {
    points: "Waarom het werkt in België",
    cases: "Belgische projecten, live",
    services: "Wat ik bouw",
    faq: "Vragen",
  },
  points: [
    { h: "Echt meertalig", p: "NL, FR en EN apart geschreven en gestructureerd: eigen URLs, hreflang en metadata per taal, zodat je gevonden wordt in Vlaanderen, Brussel en Wallonië — geen automatische vertaalwidget." },
    { h: "Iemand die jouw taal spreekt", p: "Opgeleid als ingenieur aan de KU Leuven, werk ik in het Nederlands, Frans of Engels — via videocall, e-mail of WhatsApp, met een Belgisch nummer." },
    { h: "Belgische referenties", p: "Een eventbureau in Antwerpen, een analoge fotograaf tussen Antwerpen en Brussel, yogaretreats: Belgische sites die al live staan en die je kunt bezoeken." },
    { h: "Snel en vindbaar in Google", p: "Statische pagina’s, geoptimaliseerde beelden en structured data vanaf dag één — topscores in Lighthouse en een site die zichtbaar is op Google.be." },
  ],
  cases: [
    { slug: "bermuda", note: "Antwerpen · NL · EN" },
    { slug: "analoog", note: "Antwerpen & Brussel · NL · EN · FR" },
    { slug: "milo", note: "Belgische fotograaf · EN · NL · FR" },
    { slug: "yoga", note: "België · tweetalig" },
  ],
  faq: [
    { q: "Je zit bij Lyon: werk je met Belgische klanten?", a: "Ja — het merendeel van mijn opgeleverde projecten is Belgisch (Antwerpen, Brussel en verder). Het hele project verloopt op afstand: kennismakingsgesprek, workshops via videocall, opvolging via e-mail of WhatsApp." },
    { q: "Kun je een website in het Nederlands en Frans maken?", a: "Ja. Elke taal (NL, FR, EN of een combinatie) krijgt eigen URLs, inhoud en metadata, verbonden met hreflang zodat Google elke bezoeker de juiste versie toont." },
    { q: "Wat kost een website laten maken?", a: "Elke site krijgt een vaste prijs na een gratis kennismakingsgesprek — je kent de totale kost voordat het werk begint." },
    { q: "Hoe lang duurt het om een website op maat te maken?", a: "De meeste bedrijfs- of merksites vragen 4 tot 8 weken van kennismaking tot lancering; reken op 6 tot 10 weken voor een webshop." },
    { q: "Kan ik de website zelf aanpassen?", a: "Ja. De inhoud zit in een headless CMS (Sanity): je past teksten, beelden en pagina’s zelf aan, in elke taal." },
  ],
} satisfies Landing;
