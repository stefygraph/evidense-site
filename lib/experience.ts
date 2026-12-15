import { BOOKING_URL } from "@/lib/site";

// "From experience": a hub and four cases, each a real decision from
// Stéphane's federation career told as the decision a buyer faces.
// Copy is final (dev brief 20, 15 December 2026): fix typos and fit
// only. Case pages say "an Olympic international federation" and never
// name the FEI. English only: no /fr or /de versions.

export const EXPERIENCE_PATH = "/experience";
export const APPROACH_PATH = "/#approach";
export const INDEX_URL = "https://index.evidense.io";

// Same cal.com link as the homepage, tagged per page.
export function bookingUrl(campaign: string) {
  const q = new URLSearchParams({
    utm_source: "evidense.io",
    utm_medium: "experience",
    utm_campaign: campaign,
  });
  return `${BOOKING_URL}?${q.toString()}`;
}

export type Faq = { q: string; a: string };
export type Help = { intro?: string; items?: string[]; outro?: string };
export type Case = {
  slug: string;
  title: string; // H1, also card title and page title
  cardLine: string;
  decision: string;
  did: string[];
  learned: string[];
  matters: string[];
  help: Help;
  links: { label: string; href: string; external?: boolean }[];
  faq: Faq[];
};

const SPRINT_LINK = { label: "How the Decision Sprint works", href: APPROACH_PATH };

export const CASES: Case[] = [
  {
    slug: "audience-to-revenue",
    title: "Turning an audience into revenue",
    cardLine: "Building a media business a brand can buy into.",
    decision:
      "Our audience is large. Is it sellable, to whom, in what form, and without harming our credibility?",
    did: [
      "I helped build the federation's media business from the inside. First we sold advertising space on our own platforms. Then we sold partnerships built around branded content. The new revenue line brought in CHF 1m+ in its first ten months.",
    ],
    learned: [
      "A sponsor buying a logo and a partner buying audience and content are two different products. Each needs its own offer, its own sale and its own reporting.",
      "Reach is not what a partner buys. The goal is to turn an audience into known customers: people you can identify, with their consent, and reach again on your own channels.",
      "Then show that you change their behaviour in the partner's favour: sign-ups, trials, visits, purchases. That is what the price should follow, not followers or impressions.",
      "The media inventory has to be built: formats, a defined target, a calendar, and a report after every campaign on what changed for the partner. No report, no renewal.",
      "Paid content needs clear rules: who decides what can be sold, and how it is labelled.",
      "Check existing rights first. Sponsors, event organisers and rights holders may already own part of what you want to sell.",
    ],
    matters: [
      "Your audience is growing, but partner revenue is flat.",
      "A new commercial lead has just joined.",
      "Partners ask for proof of return.",
    ],
    help: {
      intro:
        "A Decision Sprint on your owned media. We review your audience and inventory, map the rights and possible conflicts, shape a packaged offer with formats and reporting on outcomes for the partner, not reach, set rules for paid content, and build a first list of brands to approach. Usually three to four weeks.",
    },
    links: [
      SPRINT_LINK,
      { label: "See how we measure attention to Olympic sports", href: INDEX_URL, external: true },
    ],
    faq: [
      {
        q: "We have millions of followers. Is that enough to sell media?",
        a: "Not on its own. Followers are reach, and reach is not what a partner buys. Partners pay for people they can identify and for a change in what those people do: sign up, try, buy, come back. The work is to turn followers into known customers and to prove that change.",
      },
      {
        q: "Will branded content damage our editorial credibility?",
        a: "It can, if the rules are unclear. Decide in advance what can be sold, who approves it and how it is labelled.",
      },
      {
        q: "Do we need a media agency to sell this?",
        a: "Not always. First decide what you sell and at what price. Who sells it comes after.",
      },
    ],
  },
  {
    slug: "media-partner-model",
    title: "Agency, in-house, or a strategic media partner",
    cardLine: "Choosing who produces your content, and how to govern it.",
    decision:
      "How much of our production should we control, under which model, and how do we switch without breaking continuity?",
    did: [
      "The federation chose a third model. It took an equity stake in its streaming and production partner. That partner then built a team working only for the federation: TV highlights programmes first, social media later, each step replacing a previous supplier.",
      "I was the federation-side lead accountable for that team: its day-to-day performance and everything it delivered.",
    ],
    learned: [
      "Agency or in-house is not the only choice. A dedicated team at a partner keeps editorial control with you, while the partner carries the jobs, the equipment and the peaks of activity.",
      "A pool of freelancers is another option. It is flexible, but it needs someone who truly runs the pool: availability, quality, briefs and rights. Without that person, expect surprises.",
      "An equity stake aligns interests. You are no longer only paying for a service.",
      "A strategic partnership is more than a four-year contract. It needs a real steering committee, honest reporting and open books on costs and margins. Trust is built in the governance, not in the contract.",
      "It also gives you three roles at once: client, rights owner and shareholder. They can conflict, on prices or in tenders. Set clear rules on who decides, and in which role.",
      "Move step by step. Each switch replaces a supplier and carries a continuity risk.",
      "Write every role down. Without clear responsibilities, a dedicated team becomes just another agency.",
      "Name one owner on each side. On the federation side, this person sets priorities, signs off deliverables and filters internal requests.",
      "Plan automation and AI into the operating model from the start: which tasks a tool handles, which a person checks, and how the team is trained. Adoption, not the tool, decides the gain.",
    ],
    matters: [
      "Agency costs are rising and turnaround is slow.",
      "A partner offers you equity, or rights in exchange for a stake.",
      "Leadership asks: why are we paying an agency for this?",
    ],
    help: {
      intro: "Two formats.",
      items: [
        "A review of your content operations model, comparing agency, in-house, a pool of freelancers and a dedicated partner team: costs, profiles, transition plan and governance, including where automation and AI fit and how the team adopts them.",
        "If you are offered a stake in a platform or production company: an independent review of the deal, covering strategic fit, alignment of interests, conflicts between your roles, and exit options.",
      ],
    },
    links: [SPRINT_LINK],
    faq: [
      {
        q: "Is in-house always cheaper than an agency?",
        a: "No. It depends on volume, speed, rights and people. Live production and event peaks are often better outside.",
      },
      {
        q: "What is the main risk with an equity partner?",
        a: "Dependence. When one partner holds your platform, your production and your rights, you need regular reporting, clear ownership of archives, and exit terms.",
      },
      {
        q: "Who should own the relationship inside the federation?",
        a: "One named person, with the authority to set priorities and sign off deliverables.",
      },
    ],
  },
  {
    slug: "platform-and-partner-selection",
    title: "Choosing a digital platform, and the partner who builds it",
    cardLine: "A tender decided on the brief, not on the demo.",
    decision:
      "Which platform and partner should we choose, for which way of working, at what real cost over five years?",
    did: [
      "I was the project sponsor for the rebuild of the federation's websites. A dedicated project manager ran the delivery. As sponsor, I owned the decisions: the choice of technology, a tender by invitation, and the trade-offs between content, commercial needs and communication.",
    ],
    learned: [
      "A technology choice is first a choice about how you work: who publishes, how often, with which internal resources.",
      "Today a headless CMS is usually the right base: content managed once, published everywhere. Proprietary and open source both have strengths and weaknesses, in licences, hosting, skills and lock-in. Assess them against your way of working, not by habit.",
      "A tender is won or lost in the brief. Fix weighted scoring criteria before you see the bids, or you will buy the best demo.",
      "Running costs are always underestimated. Look at the total cost over three to five years: licences, hosting, maintenance and dependence on the agency.",
      "Treat UX as its own stream, separate from development. In my experience it sits best with design. Otherwise the build decides what users need.",
      "Organisations want more content than their visitors need. The result is a site with too many pages that are hardly read. Less is more, and it saves a large part of the budget.",
      "One homepage cannot serve fans, athletes, organisers, national federations and partners at once. Separating audiences is a strategic decision.",
      "Think about partners from the start: where does the site create value for them? Build the answer into the structure, not as banners added after launch.",
      "Decide who owns what after launch. That decides how well the site ages.",
      "Decide early where automation and AI help the team that publishes: tagging, translation, versions for each channel. Plan the rules and the training, or the tools will not be adopted.",
    ],
    matters: [
      "Your site is outdated, or a rebuild is planned.",
      "You are preparing a tender.",
      "A new digital lead has just joined.",
    ],
    help: {
      intro:
        "Support on your side of the table through the whole selection: brief, way of working, content scope sized to what visitors need, CMS options, scoring grid, shortlist, pitch sessions and a written recommendation, with a realistic running-cost budget. Or, before you publish the tender, a short decision note on what to ask for and what to avoid.",
    },
    links: [SPRINT_LINK],
    faq: [
      {
        q: "Should we choose the technology or the agency first?",
        a: "Neither. Start with how you will run the site day to day. The technology and the agency follow from that.",
      },
      {
        q: "How many agencies should we invite?",
        a: "Enough to compare, few enough to assess properly. Three to five is common.",
      },
      {
        q: "What is most often underestimated?",
        a: "Running costs, and the internal time needed after launch.",
      },
    ],
  },
  {
    slug: "strategy-the-institution-can-carry",
    title: "A strategy the institution can carry",
    cardLine: "Deciding what to do, what to stop, and getting the room behind it.",
    decision:
      "Where should limited resources go over the next four years, and what should we stop?",
    did: [
      "I was one of four people on the internal working group that shaped the federation's marketing and communication strategy, alongside an international strategy agency. I led most of the digital and technology elements.",
    ],
    learned: [
      "Writing the document is the easy part. The real work is getting departments, committees, members and partners behind it.",
      "A strategy that does not say what stops is a wish list.",
      "The sport calendar is the backbone. Olympic peaks and the regular season need different logics.",
      "Measure audience, engagement and value separately. An Olympic peak is not a lasting audience.",
      "When an agency writes the strategy, the value sits on the client side: a precise brief, reliable internal evidence, and someone who keeps the plan realistic for the team that will deliver it.",
    ],
    matters: [
      "A new strategic cycle is starting.",
      "New president, or new leadership.",
      "Your current strategy has never been tested against results.",
    ],
    help: {
      items: [
        "A stress-test of your current strategy: weak assumptions, misleading indicators, and what to stop.",
        "Or support on your side when an agency is writing your strategy: the brief, the evidence, a critical review and a reality check.",
      ],
    },
    links: [SPRINT_LINK],
    faq: [
      {
        q: "We already work with a strategy agency. Why add EvidenSe?",
        a: "To sit on your side of the table: sharpen the brief, bring the evidence, and check the plan can be delivered.",
      },
      {
        q: "How do you test a strategy?",
        a: "Against evidence: what the audience and commercial data actually show, and what the team can deliver.",
      },
      {
        q: "Our members are divided. Can you help?",
        a: "Yes. Getting a split room to a decision it can hold is a large part of this work.",
      },
    ],
  },
];

export const HUB = {
  title: "Decisions I have made from the inside",
  intro: [
    "Before EvidenSe, I spent twenty years inside international sport: nine at UEFA, then eleven at an Olympic international federation. These are four decisions I made or led there. They are the decisions our clients face today.",
    "I tell them without confidential details. The method is mine; the data belongs to the organisation.",
  ],
  underCards: "Each page ends with how EvidenSe helps with that decision today.",
};

export const CTA = {
  heading: "Facing this decision now?",
  line: "A 30 minute call. No preparation needed.",
  button: "Book a 30 minute call",
  secondary: "or write to us",
};

export function casePath(slug: string) {
  return `${EXPERIENCE_PATH}/${slug}`;
}

export function getCase(slug: string) {
  return CASES.find((c) => c.slug === slug);
}

// Meta description: "The decision" line, cut cleanly under ~155 characters.
export function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}
