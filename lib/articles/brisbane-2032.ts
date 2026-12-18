import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { frenchTypography } from "@/lib/labs";
import { ARTICLE_HREFLANG, type ArticleLocale } from "@/lib/articles/lausanne-vaud";

// "Brisbane 2032: how to read the IOC's programme decision", a long read in
// The Briefing, in English and French. Body in
// content/articles/brisbane-2032.<locale>.mdx; everything structured (stat
// cards, figures, tables, FAQ, sources) lives here. Facts checked on
// 18 December 2026 against the IOC pages listed in the sources. French
// terms follow the IOC's own French press release (évaluation principale,
// comparaison combinée, attrait mondial...).

export const BRISBANE_ID = "brisbane-2032";
export const BRISBANE_PATHS: Record<ArticleLocale, string> = {
  en: "/insights/brisbane-2032-olympic-programme",
  fr: "/fr/insights/brisbane-2032-programme-olympique",
};
export const BRISBANE_PATH = BRISBANE_PATHS.en;
export const BRISBANE_PUBLISHED = "2026-12-18";
export const BRISBANE_MODIFIED = "2026-12-18";
export const BRISBANE_LOCALES: ArticleLocale[] = ["en", "fr"];

type Refd = { refs: number[] };
type Discipline = { d: string; f: string; la28?: boolean };
type Source = { n: number; org: string; title: string; url: string; note: string };
type Caption = { alt: string; caption: string };

export type BrisbaneContent = {
  locale: ArticleLocale;
  htmlLang: string;
  ogLocale: string;
  meta: { title: string; description: string; ogTitle: string };
  eyebrow: string;
  h1: string;
  standfirst: string;
  byline: string;
  factsChecked: string;
  inBrief: ({ text: string } & Refd)[];
  stats: { value: string; label: string }[];
  ui: {
    breadcrumb: string;
    languageLabel: string;
    inBrief: string;
    toc: string;
    faqHeading: string;
    limitsHeading: string;
    sourcesHeading: string;
    sourceAria: string;
    photo: string;
    viaCommons: string;
    aboutLink: string;
    pct: (n: number) => string;
    places: { label: string; aria: string; recommended: string; open: string; source: string };
    calendar: { label: string; title: string; done: string; toCome: string };
    disciplines: { current: string; candidates: string; la28: string; notLa28: string; note: string };
    criteria: { label: string; aria: string; criterion: string; weight: string; source: string };
    publicTable: { pub: string; notPub: string; pubShort: string; notPubShort: string };
  };
  current: Discipline[];
  candidates: Discipline[];
  criteria: { name: string; weight: number }[];
  calendar: ({ when: string; what: string; done: boolean } & Refd)[];
  publicTable: { pub: string; pubRefs: number[]; notPub: string; notRefs: number[] }[];
  faq: ({ q: string; a: string } & Refd)[];
  cta: { eyebrow: string; heading: string; primary: string; email: string; emailSubject: string; note: string };
  limits: string;
  author: { name: string; role: string; bio: string };
  minutesRead: (n: number) => string;
  sourcesIntro: string;
  sources: Source[];
  figures: { hero: Caption; lausanne: Caption };
  about: { event: string; ioc: string };
};

const en: BrisbaneContent = {
  locale: "en",
  htmlLang: "en-GB",
  ogLocale: "en_GB",
  meta: {
    title: "Brisbane 2032: how to read the IOC’s programme decision",
    description:
      "38 disciplines recommended, 18 compared for nine places. What the IOC decided, how it measures a discipline, and six questions for federations before March 2027.",
    ogTitle: "Brisbane 2032: how to read the IOC’s programme decision",
  },
  eyebrow: "The Briefing · Brisbane 2032",
  h1: "Brisbane 2032: how to read the IOC’s programme decision",
  standfirst:
    "On 15 December 2026 the IOC recommended 38 disciplines for Brisbane 2032 and left nine places open. Eighteen disciplines are now compared for them. This note explains what was decided, how the IOC measures a discipline, and the question every federation in the comparison has to answer before March.",
  byline: "By Stéphane Schwander, founder of EvidenSe",
  factsChecked: "Facts checked on 18 December 2026",
  inBrief: [
    { text: "The IOC will propose 47 disciplines for Brisbane 2032, down from 52 at Los Angeles 2028. Thirty-eight are recommended. Nine places are open.", refs: [1] },
    { text: "Eighteen disciplines are compared for those nine places: nine already on the programme and nine candidates. All 18 are still in contention.", refs: [1] },
    { text: "Each discipline was scored on three criteria: global appeal (60%), cost and operational complexity (20%), athlete participation (20%).", refs: [1] },
    { text: "Federations present their case in March 2027. The IOC Session decides in late April 2027.", refs: [1, 2, 5] },
    { text: "The IOC now judges disciplines, not sports. A federation needs to know the audience of each discipline on its own. Many do not.", refs: [] },
  ],
  stats: [
    { value: "47", label: "disciplines proposed" },
    { value: "38", label: "recommended" },
    { value: "18", label: "for nine places" },
    { value: "60%", label: "of the score on global appeal" },
  ],
  ui: {
    breadcrumb: "The Briefing",
    languageLabel: "Language",
    inBrief: "In brief",
    toc: "In this article",
    faqHeading: "Questions readers ask",
    limitsHeading: "Limits of this note",
    sourcesHeading: "Sources",
    sourceAria: "Source",
    photo: "Photo",
    viaCommons: "via Wikimedia Commons",
    aboutLink: "More about Stéphane",
    pct: (n) => `${n}%`,
    places: {
      label: "47 places in the IOC programme for Brisbane 2032",
      aria: "47 squares: 38 filled for the disciplines already recommended, nine empty for the places still open.",
      recommended: "38 recommended",
      open: "9 open, for 18 disciplines",
      source: "Source: IOC, 15 December 2026.",
    },
    calendar: {
      label: "Brisbane 2032 programme calendar · six steps",
      title: "Four and a half months from recommendation to decision",
      done: "done",
      toCome: "to come",
    },
    disciplines: {
      current: "Already on the programme (9)",
      candidates: "Candidates (9)",
      la28: "LA28",
      notLa28: "not at LA28",
      note: "Alphabetical order, not a ranking. Source: IOC, 15 December 2026.",
    },
    criteria: {
      label: "Core Evaluation: weight of each criterion in the score",
      aria: "One bar split 60, 20 and 20 percent.",
      criterion: "Criterion",
      weight: "Weight",
      source: "Source: IOC, 15 December 2026.",
    },
    publicTable: { pub: "What is public", notPub: "What is not public", pubShort: "Public", notPubShort: "Not public" },
  },
  // 18 disciplines in the Combined Comparison, alphabetical, not a ranking. [1]
  current: [
    { d: "Cycling BMX Racing", f: "UCI" },
    { d: "Equestrian Dressage", f: "FEI" },
    { d: "Equestrian Eventing", f: "FEI" },
    { d: "Equestrian Jumping", f: "FEI" },
    { d: "Golf", f: "IGF" },
    { d: "Hockey", f: "FIH" },
    { d: "Modern Pentathlon", f: "UIPM" },
    { d: "Open Water Swimming", f: "World Aquatics" },
    { d: "Water Polo", f: "World Aquatics" },
  ],
  candidates: [
    { d: "Baseball/Softball", f: "WBSC", la28: true },
    { d: "Climbing", f: "World Climbing", la28: true },
    { d: "Cricket T20", f: "ICC", la28: true },
    { d: "Flag Football", f: "IFAF", la28: true },
    { d: "Futsal", f: "FIFA", la28: false },
    { d: "Karate", f: "WKF", la28: false },
    { d: "Skateboarding Park", f: "World Skate", la28: true },
    { d: "Skateboarding Street", f: "World Skate", la28: true },
    { d: "Surfing", f: "ISA", la28: true },
  ],
  criteria: [
    { name: "Global appeal", weight: 60 },
    { name: "Cost and operational complexity", weight: 20 },
    { name: "Athlete participation", weight: 20 },
  ],
  calendar: [
    { when: "24 June 2026", what: "The IOC Session approves the new programme methodology.", refs: [4], done: true },
    { when: "30 October 2026", what: "The Executive Board adopts the Policy for the Programme of the Olympic Games.", refs: [3], done: true },
    { when: "15 December 2026", what: "38 disciplines recommended; 18 sent to the Combined Comparison for nine places.", refs: [1], done: true },
    { when: "First quarter 2027", what: "Federations review the data on their disciplines.", refs: [1], done: false },
    { when: "March 2027", what: "Federations present their case to the Olympic Programme Working Group.", refs: [5], done: false },
    { when: "29 April to 1 May 2027", what: "The 147th IOC Session in Punta Cana decides the programme.", refs: [2, 6], done: false },
  ],
  publicTable: [
    { pub: "38 disciplines recommended, 47 to be proposed", pubRefs: [1], notPub: "The score of each discipline", notRefs: [] },
    { pub: "18 disciplines compared for nine places", pubRefs: [1], notPub: "Which criterion sent each discipline to the second round", notRefs: [] },
    { pub: "The three criteria and their weights in the Core Evaluation", pubRefs: [1], notPub: "Whether the same weights apply in the second round", notRefs: [] },
    { pub: "No fixed split between current disciplines and candidates", pubRefs: [5, 7], notPub: "How many of each will be chosen", notRefs: [] },
    { pub: "Federations present in March; the Session meets from 29 April to 1 May 2027", pubRefs: [1, 5, 6], notPub: "Whether those dates hold: the IOC says all dates are subject to change", notRefs: [6] },
    { pub: "The organisers may propose up to four more disciplines", pubRefs: [4, 8], notPub: "What the Brisbane organisers will propose", notRefs: [] },
    { pub: "The host context will be taken into account in the second round", pubRefs: [1, 11], notPub: "How much the host context will weigh", notRefs: [] },
  ],
  faq: [
    {
      q: "Has any sport been removed from Brisbane 2032?",
      a: "No. Thirty-eight disciplines are recommended and 18 others are still under consideration for nine places. The IOC Session takes the decision in April 2027.",
      refs: [1, 2],
    },
    {
      q: "What are the criteria?",
      a: "Three, in the Core Evaluation: global appeal (60%), cost and operational complexity (20%) and athlete participation (20%).",
      refs: [1],
    },
    {
      q: "When is the final decision?",
      a: "At the 147th IOC Session in Punta Cana, in late April 2027. Federations present their case in March.",
      refs: [1, 2, 5],
    },
    {
      q: "Can the host city add sports?",
      a: "Yes. The Brisbane organisers may propose up to four more disciplines, outside the 47 proposed by the IOC.",
      refs: [4, 8],
    },
    {
      q: "Does this note say who will be chosen?",
      a: "No. The scores are not public, and this note makes no forecast. It explains the process and the questions a federation can prepare.",
      refs: [],
    },
  ],
  cta: {
    eyebrow: "Work with EvidenSe",
    heading: "Working on one of the 18?",
    primary: "Book a 30 minute call",
    email: "Write to",
    emailSubject: "Brisbane 2032: an outside read",
    note: "Independent. Based in Lausanne. Working in English and French.",
  },
  limits:
    "This note uses public sources only, read up to 18 December 2026. I have not seen any federation’s data sheet or any score. The four reading mistakes in section 4 come from my own experience inside a federation; they are a judgement, not a finding. Dates can still change: the IOC says all dates on its event calendar are subject to change.",
  author: {
    name: "Stéphane Schwander",
    role: "Founder of EvidenSe",
    bio: "More than twenty years in international sport: nine years at UEFA, then eleven at the FEI, as Head of Digital and then Head of Content and Platform Management. He now advises sport organisations, rights holders, brands and investors on where commercial value is really created.",
  },
  minutesRead: (n) => `${n} min read`,
  sourcesIntro:
    "Official IOC documents come first. Federation statements and news agencies are used only for what they state themselves.",
  sources: [
    { n: 1, org: "IOC", title: "Brisbane 2032 Olympic sports programme: IOC Executive Board confirms disciplines recommended for inclusion and those requiring further evaluation", url: "https://www.olympics.com/ioc/news/brisbane-2032-olympic-sports-programme-ioc-executive-board-confirms-disciplines-recommended-for-inclusion-and-those-requiring-further-evaluation", note: "Press release, 15 December 2026." },
    { n: 2, org: "IOC", title: "Brisbane 2032 sports programme to be finalised at 147th IOC Session in April 2027", url: "https://www.olympics.com/ioc/news/brisbane-2032-sports-programme-to-be-finalised-at-147th-ioc-session-in-april-2027", note: "News, 31 October 2026." },
    { n: 3, org: "IOC", title: "Policy for the Programme of the Olympic Games", url: "https://www.olympics.com/ioc/news/ioc-publishes-policy-for-the-programme-of-the-olympic-games", note: "Policy text, adopted by the Executive Board on 30 October 2026." },
    { n: 4, org: "IOC", title: "Fit for the Future: new Olympic programme methodology approved", url: "https://www.olympics.com/ioc/news/fit-for-the-future-new-olympic-programme-methodology-approved-to-shape-more-relevant-flexible-and-sustainable-olympic-games", note: "News, 24 June 2026." },
    { n: 5, org: "IOC press conference on the Brisbane 2032 programme", title: "Transcript published by Rev", url: "https://webflow.rev.com/transcripts/ioc-press-conference-on-brisbane-2032-olympic-program", note: "15 December 2026." },
    { n: 6, org: "IOC", title: "Event calendar", url: "https://www.olympics.com/ioc/event-calendar", note: "And the 147th IOC Session page (olympics.com/ioc/session). Read on 18 December 2026." },
    { n: 7, org: "Reuters, via The Star", title: "IOC says no fixed quota for new Brisbane 2032 disciplines", url: "https://www.thestar.com.my/sport/others/2026/12/12/olympics-ioc-says-no-fixed-quota-for-new-brisbane-2032-disciplines", note: "11 December 2026." },
    { n: 8, org: "IOC", title: "Brisbane 2032 sport and discipline programme: update on eligibility process for candidate disciplines", url: "https://www.olympics.com/ioc/news/brisbane-2032-sport-and-discipline-programme-update-on-eligibility-process-for-candidate-disciplines", note: "News, 13 August 2026." },
    { n: 9, org: "FIH", title: "Statement following the IOC announcement regarding the Brisbane 2032 Olympic programme", url: "https://www.fih.hockey/news/fih-statement-following-todays-ioc-announcement-regarding-the-brisbane-2032-olympic-programme", note: "15 December 2026." },
    { n: 10, org: "UIPM", title: "UIPM notes next stage of Brisbane 2032 Olympic programme evaluation", url: "https://www.uipmworld.org/news/uipm-notes-next-stage-brisbane-2032-olympic-programme-evaluation", note: "15 December 2026." },
    { n: 11, org: "Reuters, via KFGO", title: "Queensland says IOC will consider 2032 preparations in sport selection process", url: "https://kfgo.com/2026/12/15/olympics-queensland-says-ioc-will-consider-2032-preparations-in-sport-selection-process/", note: "16 December 2026." },
  ],
  figures: {
    hero: {
      alt: "The Brisbane city centre and the Story Bridge over the Brisbane River",
      caption: "Brisbane and the Brisbane River, seen from Bowen Terrace.",
    },
    lausanne: {
      alt: "The Olympic rings at the entrance of Olympic House, the IOC headquarters in Lausanne",
      caption: "The entrance of Olympic House, the IOC headquarters in Lausanne.",
    },
  },
  about: { event: "2032 Summer Olympics", ioc: "International Olympic Committee" },
};

const frRaw: BrisbaneContent = {
  locale: "fr",
  htmlLang: "fr-CH",
  ogLocale: "fr_CH",
  meta: {
    title: "Brisbane 2032 : comment lire la décision du CIO sur le programme",
    description:
      "38 disciplines recommandées, 18 comparées pour neuf places. Ce que le CIO a décidé, comment il évalue une discipline, et six questions pour les fédérations avant mars 2027.",
    ogTitle: "Brisbane 2032 : comment lire la décision du CIO sur le programme",
  },
  eyebrow: "The Briefing · Brisbane 2032",
  h1: "Brisbane 2032 : comment lire la décision du CIO sur le programme",
  standfirst:
    "Le 15 décembre 2026, le CIO a recommandé 38 disciplines pour Brisbane 2032 et laissé neuf places ouvertes. Dix-huit disciplines sont désormais comparées pour les obtenir. Cette note explique ce qui a été décidé, comment le CIO évalue une discipline, et la question à laquelle chaque fédération de la comparaison doit répondre avant mars.",
  byline: "Par Stéphane Schwander, fondateur d'EvidenSe",
  factsChecked: "Faits vérifiés le 18 décembre 2026",
  inBrief: [
    { text: "Le CIO proposera 47 disciplines pour Brisbane 2032, contre 52 à Los Angeles 2028. Trente-huit sont recommandées. Neuf places restent ouvertes.", refs: [1] },
    { text: "Dix-huit disciplines sont comparées pour ces neuf places : neuf déjà au programme et neuf candidates. Les 18 restent en lice.", refs: [1] },
    { text: "Chaque discipline a été notée sur trois critères : attrait mondial (60 %), coût et complexité opérationnelle (20 %), participation des athlètes (20 %).", refs: [1] },
    { text: "Les fédérations présentent leur dossier en mars 2027. La Session du CIO décide fin avril 2027.", refs: [1, 2, 5] },
    { text: "Le CIO juge désormais des disciplines, et non des sports. Une fédération doit connaître l'audience de chaque discipline prise séparément. Beaucoup ne la connaissent pas.", refs: [] },
  ],
  stats: [
    { value: "47", label: "disciplines proposées" },
    { value: "38", label: "recommandées" },
    { value: "18", label: "pour neuf places" },
    { value: "60 %", label: "de la note sur l'attrait mondial" },
  ],
  ui: {
    breadcrumb: "The Briefing",
    languageLabel: "Langue",
    inBrief: "En bref",
    toc: "Dans cet article",
    faqHeading: "Questions fréquentes",
    limitsHeading: "Limites de cette note",
    sourcesHeading: "Sources",
    sourceAria: "Source",
    photo: "Photo",
    viaCommons: "via Wikimedia Commons",
    aboutLink: "En savoir plus sur Stéphane",
    pct: (n) => `${n}\u00a0%`,
    places: {
      label: "47 places au programme du CIO pour Brisbane 2032",
      aria: "47 carrés : 38 pleins pour les disciplines déjà recommandées, neuf vides pour les places encore ouvertes.",
      recommended: "38 recommandées",
      open: "9 ouvertes, pour 18 disciplines",
      source: "Source : CIO, 15 décembre 2026.",
    },
    calendar: {
      label: "Calendrier du programme de Brisbane 2032 · six étapes",
      title: "Quatre mois et demi entre la recommandation et la décision",
      done: "fait",
      toCome: "à venir",
    },
    disciplines: {
      current: "Déjà au programme (9)",
      candidates: "Candidates (9)",
      la28: "LA28",
      notLa28: "pas à LA28",
      note: "Ordre alphabétique du CIO, pas un classement. Source : CIO, 15 décembre 2026.",
    },
    criteria: {
      label: "Évaluation principale : poids de chaque critère dans la note",
      aria: "Une barre répartie en 60, 20 et 20 pour cent.",
      criterion: "Critère",
      weight: "Poids",
      source: "Source : CIO, 15 décembre 2026.",
    },
    publicTable: { pub: "Ce qui est public", notPub: "Ce qui ne l'est pas", pubShort: "Public", notPubShort: "Non public" },
  },
  // Names and order as in the IOC's French press release of 15 December 2026.
  current: [
    { d: "Cyclisme : BMX Racing", f: "UCI" },
    { d: "Golf", f: "IGF" },
    { d: "Hockey", f: "FIH" },
    { d: "Natation en eau libre", f: "World Aquatics" },
    { d: "Pentathlon moderne", f: "UIPM" },
    { d: "Sports équestres : concours complet", f: "FEI" },
    { d: "Sports équestres : dressage", f: "FEI" },
    { d: "Sports équestres : saut d'obstacles", f: "FEI" },
    { d: "Water-polo", f: "World Aquatics" },
  ],
  candidates: [
    { d: "Baseball/softball", f: "WBSC", la28: true },
    { d: "Cricket T20", f: "ICC", la28: true },
    { d: "Escalade", f: "World Climbing", la28: true },
    { d: "Flag football", f: "IFAF", la28: true },
    { d: "Futsal", f: "FIFA", la28: false },
    { d: "Karaté", f: "WKF", la28: false },
    { d: "Skateboard park", f: "World Skate", la28: true },
    { d: "Skateboard street", f: "World Skate", la28: true },
    { d: "Surf", f: "ISA", la28: true },
  ],
  criteria: [
    { name: "Attrait mondial", weight: 60 },
    { name: "Coût et complexité opérationnelle", weight: 20 },
    { name: "Participation des athlètes", weight: 20 },
  ],
  calendar: [
    { when: "24 juin 2026", what: "La Session du CIO approuve la nouvelle méthodologie du programme.", refs: [4], done: true },
    { when: "30 octobre 2026", what: "La commission exécutive adopte la politique applicable au programme des Jeux Olympiques.", refs: [3], done: true },
    { when: "15 décembre 2026", what: "38 disciplines recommandées ; 18 envoyées en comparaison combinée pour neuf places.", refs: [1], done: true },
    { when: "Premier trimestre 2027", what: "Les fédérations examinent les données de leurs disciplines.", refs: [1], done: false },
    { when: "Mars 2027", what: "Les fédérations présentent leur dossier au groupe de travail sur le programme olympique.", refs: [5], done: false },
    { when: "29 avril au 1er mai 2027", what: "La 147e Session du CIO, à Punta Cana, décide du programme.", refs: [2, 6], done: false },
  ],
  publicTable: [
    { pub: "38 disciplines recommandées, 47 à proposer", pubRefs: [1], notPub: "La note de chaque discipline", notRefs: [] },
    { pub: "18 disciplines comparées pour neuf places", pubRefs: [1], notPub: "Le critère qui a envoyé chaque discipline au second tour", notRefs: [] },
    { pub: "Les trois critères et leur poids dans l'évaluation principale", pubRefs: [1], notPub: "Si les mêmes poids s'appliquent au second tour", notRefs: [] },
    { pub: "Pas de répartition fixe entre disciplines existantes et candidates", pubRefs: [5, 7], notPub: "Combien de chacune seront retenues", notRefs: [] },
    { pub: "Les fédérations présentent en mars ; la Session se tient du 29 avril au 1er mai 2027", pubRefs: [1, 5, 6], notPub: "Si ces dates tiendront : le CIO les donne sous réserve de modification", notRefs: [6] },
    { pub: "Le comité d'organisation peut proposer jusqu'à quatre disciplines de plus", pubRefs: [4, 8], notPub: "Ce que proposera le comité d'organisation de Brisbane", notRefs: [] },
    { pub: "Le contexte de l'hôte sera pris en compte au second tour", pubRefs: [1, 11], notPub: "Le poids qu'aura ce contexte", notRefs: [] },
  ],
  faq: [
    {
      q: "Un sport a-t-il été retiré de Brisbane 2032 ?",
      a: "Non. Trente-huit disciplines sont recommandées et 18 autres restent en lice pour neuf places. La Session du CIO décidera en avril 2027.",
      refs: [1, 2],
    },
    {
      q: "Quels sont les critères ?",
      a: "Trois, dans l'évaluation principale : l'attrait mondial (60 %), le coût et la complexité opérationnelle (20 %) et la participation des athlètes (20 %).",
      refs: [1],
    },
    {
      q: "Quand la décision finale sera-t-elle prise ?",
      a: "Lors de la 147e Session du CIO, à Punta Cana, fin avril 2027. Les fédérations présentent leur dossier en mars.",
      refs: [1, 2, 5],
    },
    {
      q: "La ville hôte peut-elle ajouter des sports ?",
      a: "Oui. Le comité d'organisation de Brisbane peut proposer jusqu'à quatre disciplines supplémentaires, en dehors des 47 proposées par le CIO.",
      refs: [4, 8],
    },
    {
      q: "Cette note dit-elle quelles disciplines seront retenues ?",
      a: "Non. Les notes ne sont pas publiques et cette note ne fait aucune prévision. Elle explique le processus et les questions qu'une fédération peut préparer.",
      refs: [],
    },
  ],
  cta: {
    eyebrow: "Travailler avec EvidenSe",
    heading: "Vous travaillez sur l'une des 18 ?",
    primary: "Réserver un appel de 30 minutes",
    email: "Écrire à",
    emailSubject: "Brisbane 2032 : un regard extérieur",
    note: "Indépendant. Basé à Lausanne. En français et en anglais.",
  },
  limits:
    "Cette note s'appuie uniquement sur des sources publiques, consultées jusqu'au 18 décembre 2026. Je n'ai vu ni la fiche de données d'une fédération ni aucune note. Les quatre erreurs de lecture de la section 4 viennent de ma propre expérience dans une fédération ; c'est un jugement, pas un constat. Les dates peuvent encore changer : le CIO indique que toutes les dates de son calendrier sont données sous réserve de modification.",
  author: {
    name: "Stéphane Schwander",
    role: "Fondateur d'EvidenSe",
    bio: "Plus de vingt ans dans le sport international : neuf ans à l'UEFA, puis onze à la FEI, comme Head of Digital puis Head of Content and Platform Management. Il conseille aujourd'hui les organisations sportives, les détenteurs de droits, les marques et les investisseurs sur la création réelle de valeur commerciale.",
  },
  minutesRead: (n) => `${n} min de lecture`,
  sourcesIntro:
    "Les documents officiels du CIO passent en premier, dans leur version française. Les déclarations des fédérations et les dépêches d'agences ne sont utilisées que pour ce qu'elles affirment elles-mêmes. Les sources disponibles en anglais seulement sont signalées.",
  sources: [
    { n: 1, org: "CIO", title: "Programme olympique de Brisbane 2032 : la commission exécutive du CIO confirme les disciplines dont l'admission est recommandée et celles nécessitant une évaluation plus approfondie", url: "https://www.olympics.com/cio/news/programme-olympique-de-brisbane-2032-la-commission-executive-du-cio-confirme-les-disciplines-dont-l-admission-est-recommandee-et-celles-necessitant-une-evaluation-plus-approfondie", note: "Communiqué de presse, 15 décembre 2026." },
    { n: 2, org: "CIO", title: "Le programme sportif de Brisbane 2032 sera finalisé lors de la 147e Session du CIO en avril 2027", url: "https://www.olympics.com/cio/news/le-programme-sportif-de-brisbane-2032-sera-finalise-lors-de-la-147e-session-du-cio-en-avril-2027", note: "Actualité, 31 octobre 2026." },
    { n: 3, org: "CIO", title: "Le CIO publie la politique applicable au programme des Jeux Olympiques", url: "https://www.olympics.com/cio/news/le-cio-publie-la-politique-applicable-au-programme-des-jeux-olympiques", note: "Texte adopté par la commission exécutive le 30 octobre 2026." },
    { n: 4, org: "CIO", title: "Processus « Fit for the Future » : adoption d'une nouvelle méthodologie pour le programme olympique", url: "https://www.olympics.com/cio/news/processus-fit-for-the-future-adoption-d-une-nouvelle-methodologie-pour-le-programme-olympique-en-vue-de-jeux-plus-pertinents-plus-flexibles-et-plus-durables", note: "Actualité, 24 juin 2026." },
    { n: 5, org: "Conférence de presse du CIO sur le programme de Brisbane 2032", title: "Transcription publiée par Rev", url: "https://webflow.rev.com/transcripts/ioc-press-conference-on-brisbane-2032-olympic-program", note: "15 décembre 2026. En anglais." },
    { n: 6, org: "CIO", title: "Évènements du CIO", url: "https://www.olympics.com/cio/evenements-du-cio", note: "Et la page de la 147e Session (olympics.com/cio/session). Consultés le 18 décembre 2026." },
    { n: 7, org: "Reuters, via The Star", title: "IOC says no fixed quota for new Brisbane 2032 disciplines", url: "https://www.thestar.com.my/sport/others/2026/12/12/olympics-ioc-says-no-fixed-quota-for-new-brisbane-2032-disciplines", note: "11 décembre 2026. En anglais." },
    { n: 8, org: "CIO", title: "Programme des sports et disciplines de Brisbane 2032 : point sur la procédure de sélection des disciplines candidates", url: "https://www.olympics.com/cio/news/programme-des-sports-et-disciplines-de-brisbane-2032-point-sur-la-procedure-de-selection-des-disciplines-candidates", note: "Actualité, 13 août 2026." },
    { n: 9, org: "FIH", title: "Statement following the IOC announcement regarding the Brisbane 2032 Olympic programme", url: "https://www.fih.hockey/news/fih-statement-following-todays-ioc-announcement-regarding-the-brisbane-2032-olympic-programme", note: "15 décembre 2026. En anglais." },
    { n: 10, org: "UIPM", title: "UIPM notes next stage of Brisbane 2032 Olympic programme evaluation", url: "https://www.uipmworld.org/news/uipm-notes-next-stage-brisbane-2032-olympic-programme-evaluation", note: "15 décembre 2026. En anglais." },
    { n: 11, org: "Reuters, via KFGO", title: "Queensland says IOC will consider 2032 preparations in sport selection process", url: "https://kfgo.com/2026/12/15/olympics-queensland-says-ioc-will-consider-2032-preparations-in-sport-selection-process/", note: "16 décembre 2026. En anglais." },
  ],
  figures: {
    hero: {
      alt: "Le centre de Brisbane et le Story Bridge au-dessus de la Brisbane River",
      caption: "Brisbane et la Brisbane River, vues depuis Bowen Terrace.",
    },
    lausanne: {
      alt: "Les anneaux olympiques à l'entrée de la Maison olympique, siège du CIO à Lausanne",
      caption: "L'entrée de la Maison olympique, siège du CIO à Lausanne.",
    },
  },
  about: { event: "Jeux olympiques d'été de 2032", ioc: "Comité international olympique" },
};

// Non-breaking spaces before : ; ? ! % and inside « », on every French string.
function withFrenchTypography<T>(value: T): T {
  if (typeof value === "string") return frenchTypography(value) as T;
  if (Array.isArray(value)) return value.map(withFrenchTypography) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withFrenchTypography(v)])) as T;
  }
  return value;
}

export const BRISBANE_CONTENT: Record<ArticleLocale, BrisbaneContent> = {
  en,
  fr: withFrenchTypography(frRaw),
};

// Photographs: Wikimedia Commons, free licences, checked on their file pages.
// Captions and alt text are per language, in BRISBANE_CONTENT[locale].figures.
export const BRISBANE_FIGURES = {
  hero: {
    path: "8/88/Brisbane_CBD_and_Brisbane_River_views_from_Bowen_Terrace_03.jpg",
    width: 1600,
    height: 929,
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  lausanne: {
    path: "5/59/Entr%C3%A9e_si%C3%A8ge_CIO.jpg",
    width: 3712,
    height: 5568,
    author: "Gzzz",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    // Portrait original, shown in a 4:3 frame centred on the rings.
    crop: { aspect: "4 / 3", position: "50% 47%" },
  },
} as const;

export function brisbaneMetadata(locale: ArticleLocale): Metadata {
  const c = BRISBANE_CONTENT[locale];
  return {
    title: `${c.meta.title} | EvidenSe`,
    description: c.meta.description,
    alternates: {
      canonical: BRISBANE_PATHS[locale],
      languages: {
        [ARTICLE_HREFLANG.en]: BRISBANE_PATHS.en,
        [ARTICLE_HREFLANG.fr]: BRISBANE_PATHS.fr,
        "x-default": BRISBANE_PATHS.en,
      },
    },
    authors: [{ name: "Stéphane Schwander", url: `${SITE_URL}/about` }],
    openGraph: {
      title: c.meta.ogTitle,
      description: c.meta.description,
      type: "article",
      url: BRISBANE_PATHS[locale],
      siteName: "EvidenSe",
      locale: c.ogLocale,
      alternateLocale: BRISBANE_LOCALES.filter((l) => l !== locale).map((l) => BRISBANE_CONTENT[l].ogLocale),
      publishedTime: BRISBANE_PUBLISHED,
      modifiedTime: BRISBANE_MODIFIED,
      authors: [`${SITE_URL}/about`],
    },
    twitter: { card: "summary_large_image", title: c.meta.ogTitle, description: c.meta.description },
  };
}
