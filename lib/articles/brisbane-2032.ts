import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

// "Brisbane 2032: how to read the IOC's programme decision", a long read in
// The Briefing (English first; the French version follows once approved).
// Body in content/articles/brisbane-2032.en.mdx; everything structured
// (stat cards, figures, tables, FAQ, sources) lives here. Facts checked on
// 18 December 2026 against the IOC pages listed in SOURCES.

export const BRISBANE_ID = "brisbane-2032";
export const BRISBANE_PATH = "/insights/brisbane-2032-olympic-programme";
export const BRISBANE_PUBLISHED = "2026-12-18";
export const BRISBANE_MODIFIED = "2026-12-18";

export const BRISBANE_META = {
  title: "Brisbane 2032: how to read the IOC’s programme decision",
  description:
    "38 disciplines recommended, 18 compared for nine places. What the IOC decided, how it measures a discipline, and six questions for federations before March 2027.",
  ogTitle: "Brisbane 2032: how to read the IOC’s programme decision",
};

export const BRISBANE = {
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
};

// 18 disciplines in the Combined Comparison, alphabetical, not a ranking. [1]
export const CURRENT = [
  { d: "Cycling BMX Racing", f: "UCI" },
  { d: "Equestrian Dressage", f: "FEI" },
  { d: "Equestrian Eventing", f: "FEI" },
  { d: "Equestrian Jumping", f: "FEI" },
  { d: "Golf", f: "IGF" },
  { d: "Hockey", f: "FIH" },
  { d: "Modern Pentathlon", f: "UIPM" },
  { d: "Open Water Swimming", f: "World Aquatics" },
  { d: "Water Polo", f: "World Aquatics" },
];
export const CANDIDATES = [
  { d: "Baseball/Softball", f: "WBSC", la28: true },
  { d: "Climbing", f: "World Climbing", la28: true },
  { d: "Cricket T20", f: "ICC", la28: true },
  { d: "Flag Football", f: "IFAF", la28: true },
  { d: "Futsal", f: "FIFA", la28: false },
  { d: "Karate", f: "WKF", la28: false },
  { d: "Skateboarding Park", f: "World Skate", la28: true },
  { d: "Skateboarding Street", f: "World Skate", la28: true },
  { d: "Surfing", f: "ISA", la28: true },
];

export const CRITERIA = [
  { name: "Global appeal", weight: 60 },
  { name: "Cost and operational complexity", weight: 20 },
  { name: "Athlete participation", weight: 20 },
];

export const CALENDAR = [
  { when: "24 June 2026", what: "The IOC Session approves the new programme methodology.", refs: [4], done: true },
  { when: "30 October 2026", what: "The Executive Board adopts the Policy for the Programme of the Olympic Games.", refs: [3], done: true },
  { when: "15 December 2026", what: "38 disciplines recommended; 18 sent to the Combined Comparison for nine places.", refs: [1], done: true },
  { when: "First quarter 2027", what: "Federations review the data on their disciplines.", refs: [1], done: false },
  { when: "March 2027", what: "Federations present their case to the Olympic Programme Working Group.", refs: [5], done: false },
  { when: "29 April to 1 May 2027", what: "The 147th IOC Session in Punta Cana decides the programme.", refs: [2, 6], done: false },
];

export const PUBLIC_TABLE: { pub: string; pubRefs: number[]; notPub: string; notRefs: number[] }[] = [
  { pub: "38 disciplines recommended, 47 to be proposed", pubRefs: [1], notPub: "The score of each discipline", notRefs: [] },
  { pub: "18 disciplines compared for nine places", pubRefs: [1], notPub: "Which criterion sent each discipline to the second round", notRefs: [] },
  { pub: "The three criteria and their weights in the Core Evaluation", pubRefs: [1], notPub: "Whether the same weights apply in the second round", notRefs: [] },
  { pub: "No fixed split between current disciplines and candidates", pubRefs: [5, 7], notPub: "How many of each will be chosen", notRefs: [] },
  { pub: "Federations present in March; the Session meets from 29 April to 1 May 2027", pubRefs: [1, 5, 6], notPub: "Whether those dates hold: the IOC says all dates are subject to change", notRefs: [6] },
  { pub: "The organisers may propose up to four more disciplines", pubRefs: [4, 8], notPub: "What the Brisbane organisers will propose", notRefs: [] },
  { pub: "The Queensland government says the IOC will consider local preparations", pubRefs: [11], notPub: "How much the host context will weigh", notRefs: [] },
];

export const FAQ = [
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
];

export const SOURCES_INTRO =
  "Official IOC documents come first. Federation statements and news agencies are used only for what they state themselves.";

export const SOURCES = [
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
];

// Photographs: Wikimedia Commons, free licences, checked on their file pages.
export const BRISBANE_FIGURES = {
  hero: {
    path: "8/88/Brisbane_CBD_and_Brisbane_River_views_from_Bowen_Terrace_03.jpg",
    width: 1600,
    height: 929,
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    alt: "The Brisbane city centre and the Story Bridge over the Brisbane River",
    caption: "Brisbane and the Brisbane River, seen from Bowen Terrace.",
  },
  lausanne: {
    path: "5/59/Entr%C3%A9e_si%C3%A8ge_CIO.jpg",
    width: 3712,
    height: 5568,
    author: "Gzzz",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    alt: "The Olympic rings at the entrance of Olympic House, the IOC headquarters in Lausanne",
    caption: "The entrance of Olympic House, the IOC headquarters in Lausanne.",
    // Portrait original, shown in a 4:3 frame centred on the rings.
    crop: { aspect: "4 / 3", position: "50% 47%" },
  },
} as const;

export function brisbaneMetadata(): Metadata {
  return {
    title: `${BRISBANE_META.title} | EvidenSe`,
    description: BRISBANE_META.description,
    alternates: { canonical: BRISBANE_PATH },
    authors: [{ name: "Stéphane Schwander", url: `${SITE_URL}/about` }],
    openGraph: {
      title: BRISBANE_META.ogTitle,
      description: BRISBANE_META.description,
      type: "article",
      url: BRISBANE_PATH,
      siteName: "EvidenSe",
      locale: "en_GB",
      publishedTime: BRISBANE_PUBLISHED,
      modifiedTime: BRISBANE_MODIFIED,
      authors: [`${SITE_URL}/about`],
    },
    twitter: { card: "summary_large_image", title: BRISBANE_META.ogTitle, description: BRISBANE_META.description },
  };
}
