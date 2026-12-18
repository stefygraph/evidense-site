import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import readingTime from "reading-time";
import Footer from "../Footer";
import Header from "../Header";
import ArticleTracking from "./ArticleTracking";
import { BOOKING_URL, CONTACT_EMAIL, FOUNDER_SAME_AS, SITE_URL } from "@/lib/site";
import { BRIEFING_PATHS } from "@/lib/articles/registry";
import { frenchTypography } from "@/lib/labs";
import { ARTICLE_HREFLANG, commonsFilePage, commonsSrcSet, commonsThumb, type ArticleLocale } from "@/lib/articles/lausanne-vaud";
import {
  BRISBANE_CONTENT,
  BRISBANE_FIGURES,
  BRISBANE_ID,
  BRISBANE_LOCALES,
  BRISBANE_MODIFIED,
  BRISBANE_PATHS,
  BRISBANE_PUBLISHED,
  type BrisbaneContent,
} from "@/lib/articles/brisbane-2032";

// Brisbane 2032 long read. Same reading layout as the Lausanne and Vaud
// article (one column, sticky contents and booking button on wide screens),
// with its own figures drawn in HTML and inline SVG so every word stays
// readable by search engines and LLMs. One component for English and
// French; every string comes from BRISBANE_CONTENT[locale].

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

function Ref({ n }: { n: string }) {
  return (
    <sup className="lv-ref">
      <a href={`#source-${n}`} aria-label={`Source ${n}`}>
        {n}
      </a>
    </sup>
  );
}

function Refs({ refs }: { refs: number[] }) {
  return (
    <>
      {refs.map((n) => (
        <Ref key={n} n={String(n)} />
      ))}
    </>
  );
}

const label = "font-sans text-[11px] uppercase tracking-[0.15em] text-foreground/50";
const border = "border-[var(--color-slate)]/40";
const primaryBtn =
  "inline-block text-center font-sans text-sm font-semibold uppercase tracking-widest text-background bg-foreground px-7 py-3.5 hover:bg-foreground/85 transition-colors";

type FigureKey = keyof typeof BRISBANE_FIGURES;

function Photo({
  c,
  id,
  priority = false,
  className = "",
  imgClassName = "",
  sizes,
}: {
  c: BrisbaneContent;
  id: FigureKey;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  sizes: string;
}) {
  const f = BRISBANE_FIGURES[id];
  const text = c.figures[id];
  const crop = "crop" in f ? f.crop : undefined;
  return (
    <figure className={className}>
      {/* Wikimedia Commons thumbnails at standard widths, served from Wikimedia's CDN. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={commonsThumb(f.path, 1280)}
        srcSet={commonsSrcSet(f.path)}
        sizes={sizes}
        width={f.width}
        height={f.height}
        alt={text.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`block w-full h-auto bg-[var(--color-slate)]/20 ${imgClassName}`}
        style={crop ? { aspectRatio: crop.aspect, objectFit: "cover", objectPosition: crop.position } : undefined}
      />
      <figcaption className="mt-3 font-sans text-xs md:text-[13px] font-light leading-relaxed text-foreground/55">
        {text.caption}{" "}
        <span className="text-foreground/40">
          {c.ui.photo}
          {c.locale === "fr" ? "\u00a0: " : ": "}
          <a href={commonsFilePage(f.path)} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-foreground">
            {f.author}
          </a>
          ,{" "}
          <a href={f.licenceUrl} target="_blank" rel="noopener license" className="underline underline-offset-2 hover:text-foreground">
            {f.licence}
          </a>
          , {c.ui.viaCommons}
        </span>
      </figcaption>
    </figure>
  );
}

// 47 places: 38 recommended (filled), nine open (outlined).
function PlacesFigure({ c }: { c: BrisbaneContent }) {
  const u = c.ui.places;
  const cols = 12;
  const size = 22;
  const gap = 6;
  const rows = Math.ceil(47 / cols);
  const w = cols * size + (cols - 1) * gap;
  const h = rows * size + (rows - 1) * gap;
  return (
    <figure className={`my-10 border ${border} p-5 md:p-7`}>
      <figcaption className={label}>{u.label}</figcaption>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-6 w-full max-w-[420px] h-auto"
        role="img"
        aria-label={u.aria}
      >
        {Array.from({ length: 47 }, (_, i) => {
          const x = (i % cols) * (size + gap);
          const y = Math.floor(i / cols) * (size + gap);
          const filled = i < 38;
          return (
            <rect
              key={i}
              x={filled ? x : x + 0.75}
              y={filled ? y : y + 0.75}
              width={filled ? size : size - 1.5}
              height={filled ? size : size - 1.5}
              rx="2"
              fill={filled ? "rgb(95,122,108)" : "none"}
              stroke={filled ? "none" : "rgb(243,241,236)"}
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-sans text-sm text-foreground/80">
        <span className="flex items-center gap-2">
          <span className="inline-block w-3.5 h-3.5 rounded-[2px] bg-[var(--color-moss)]" aria-hidden="true" />
          {u.recommended}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block w-3.5 h-3.5 rounded-[2px] border-[1.5px] border-foreground/75" aria-hidden="true" />
          {u.open}
        </span>
      </div>
      <p className="mt-4 font-sans text-xs font-light text-foreground/55">
        {u.source}
        <Ref n="1" />
      </p>
    </figure>
  );
}

function CalendarFigure({ c }: { c: BrisbaneContent }) {
  const u = c.ui.calendar;
  const CALENDAR = c.calendar;
  return (
    <figure className={`my-10 border ${border} p-5 md:p-7`}>
      <figcaption>
        <span className={label}>{u.label}</span>
        <span className="mt-2 block font-serif text-xl md:text-2xl leading-snug text-foreground">
          {u.title}
        </span>
      </figcaption>
      <ol className="mt-6 relative">
        {CALENDAR.map((s, i) => (
          <li key={s.when} className="relative pl-8 pb-6 last:pb-0">
            {i < CALENDAR.length - 1 && (
              <span
                className={`absolute left-[7px] top-4 bottom-0 w-px ${s.done ? "bg-[var(--color-moss)]" : "bg-foreground/25"}`}
                aria-hidden="true"
              />
            )}
            <span
              className={`absolute left-0 top-1 w-[15px] h-[15px] rounded-full ${
                s.done ? "bg-[var(--color-moss)]" : "border-[1.5px] border-foreground/70 bg-background"
              }`}
              aria-hidden="true"
            />
            <p className="font-sans text-xs uppercase tracking-[0.12em] text-foreground/55">
              {s.when} <span className="normal-case tracking-normal text-foreground/40">· {s.done ? u.done : u.toCome}</span>
            </p>
            <p className="mt-1 font-sans text-base leading-snug text-foreground/90">
              {s.what}
              <Refs refs={s.refs} />
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function DisciplinesFigure({ c }: { c: BrisbaneContent }) {
  const u = c.ui.disciplines;
  return (
    <div className="my-10 grid sm:grid-cols-2 gap-4">
      <div className={`border ${border} p-5`}>
        <p className={label}>{u.current}</p>
        <ul className="mt-3">
          {c.current.map((x) => (
            <li key={x.d} className={`py-2 border-b ${border} last:border-b-0 flex items-baseline justify-between gap-4 font-sans text-sm`}>
              <span className="text-foreground">{x.d}</span>
              <span className="text-foreground/55 text-xs text-right">{x.f}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`border ${border} p-5`}>
        <p className={label}>{u.candidates}</p>
        <ul className="mt-3">
          {c.candidates.map((x) => (
            <li key={x.d} className={`py-2 border-b ${border} last:border-b-0 flex items-baseline justify-between gap-4 font-sans text-sm`}>
              <span className="text-foreground">{x.d}</span>
              <span className="text-foreground/55 text-xs text-right">
                {x.f}
                <span className={`ml-2 ${x.la28 ? "text-[var(--color-moss)] brightness-125" : "text-foreground/35"}`}>
                  {x.la28 ? u.la28 : u.notLa28}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="sm:col-span-2 font-sans text-xs font-light text-foreground/55">
        {u.note}
        <Ref n="1" />
      </p>
    </div>
  );
}

function CriteriaFigure({ c }: { c: BrisbaneContent }) {
  const u = c.ui.criteria;
  const CRITERIA = c.criteria;
  return (
    <figure className={`my-10 border ${border} p-5 md:p-7`}>
      <figcaption className={label}>{u.label}</figcaption>
      <div className="mt-6 flex h-10 w-full overflow-hidden" role="img" aria-label={u.aria}>
        {CRITERIA.map((x, i) => (
          <div
            key={x.name}
            className={`h-full flex items-center px-3 font-sans text-sm font-semibold ${
              i === 0 ? "bg-[var(--color-moss)] text-foreground" : "bg-foreground/15 text-foreground/85"
            } ${i > 0 ? "border-l-2 border-background" : ""}`}
            style={{ width: `${x.weight}%` }}
          >
            {c.ui.pct(x.weight)}
          </div>
        ))}
      </div>
      <table className="mt-6 w-full font-sans text-sm">
        <thead>
          <tr className={`border-b ${border} ${label}`}>
            <th scope="col" className="text-left font-normal pb-2">{u.criterion}</th>
            <th scope="col" className="text-right font-normal pb-2">{u.weight}</th>
          </tr>
        </thead>
        <tbody>
          {CRITERIA.map((x) => (
            <tr key={x.name} className={`border-b ${border} last:border-b-0`}>
              <td className="py-2.5 text-foreground">{x.name}</td>
              <td className="py-2.5 text-right text-foreground tabular-nums">{c.ui.pct(x.weight)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 font-sans text-xs font-light text-foreground/55">
        {u.source}
        <Ref n="1" />
      </p>
    </figure>
  );
}

function PublicTableFigure({ c }: { c: BrisbaneContent }) {
  const u = c.ui.publicTable;
  return (
    <div className="my-10">
      <div className={`hidden sm:grid grid-cols-2 gap-6 pb-3 border-b ${border} ${label}`}>
        <span>{u.pub}</span>
        <span>{u.notPub}</span>
      </div>
      {c.publicTable.map((r) => (
        <div key={r.pub} className={`grid sm:grid-cols-2 gap-x-6 gap-y-2 py-4 border-b ${border}`}>
          <p className="font-sans text-base text-foreground">
            <span className={`sm:hidden block mb-1 ${label}`}>{u.pubShort}</span>
            {r.pub}
            <Refs refs={r.pubRefs} />
          </p>
          <p className="font-sans text-base font-light text-foreground/65">
            <span className={`sm:hidden block mb-1 ${label}`}>{u.notPubShort}</span>
            {r.notPub}
            <Refs refs={r.notRefs} />
          </p>
        </div>
      ))}
    </div>
  );
}

function CtaBlock({ content }: { content: BrisbaneContent }) {
  const c = content.cta;
  return (
    <section id="contact" className="my-14 bg-[var(--color-moss)]/10 border border-[var(--color-moss)]/60 p-6 md:p-10" data-track="cta">
      <p className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-moss)] font-semibold">{c.eyebrow}</p>
      <h2 className="mt-4 font-serif text-2xl md:text-3xl leading-snug text-foreground text-balance">{c.heading}</h2>
      <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-x-8">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="booking_main" className={primaryBtn}>
          {c.primary}
        </a>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.emailSubject)}`}
          data-cta="email"
          className="font-sans text-sm text-foreground/80 underline underline-offset-4 decoration-[var(--color-moss)] hover:text-foreground"
        >
          {c.email} {CONTACT_EMAIL}
        </a>
      </div>
      <p className="mt-6 font-sans text-xs font-light text-foreground/50">{c.note}</p>
    </section>
  );
}

function jsonLd(c: BrisbaneContent, toc: { id: string; title: string }[]) {
  const url = `${SITE_URL}${BRISBANE_PATHS[c.locale]}`;
  const other = c.locale === "en" ? "fr" : "en";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.h1,
        description: c.meta.description,
        url,
        mainEntityOfPage: url,
        inLanguage: c.htmlLang,
        datePublished: BRISBANE_PUBLISHED,
        dateModified: BRISBANE_MODIFIED,
        image: commonsThumb(BRISBANE_FIGURES.hero.path, 1920),
        author: { "@id": `${SITE_URL}/#stephane`, "@type": "Person", name: "Stéphane Schwander", url: `${SITE_URL}/about`, sameAs: FOUNDER_SAME_AS },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: [
          { "@type": "SportsEvent", name: c.about.event, sameAs: "https://www.wikidata.org/wiki/Q31039462" },
          { "@type": "SportsOrganization", name: c.about.ioc, sameAs: "https://www.wikidata.org/wiki/Q40970" },
        ],
        articleSection: toc.map((s) => s.title),
        citation: c.sources.map((s) => s.url),
        [c.locale === "en" ? "workTranslation" : "translationOfWork"]: {
          "@id": `${SITE_URL}${BRISBANE_PATHS[other]}#article`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "EvidenSe", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "The Briefing", item: `${SITE_URL}${BRIEFING_PATHS[c.locale]}` },
          { "@type": "ListItem", position: 3, name: c.meta.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: c.htmlLang,
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export default async function BrisbaneArticle({ locale }: { locale: ArticleLocale }) {
  const c = BRISBANE_CONTENT[locale];
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "articles", `${BRISBANE_ID}.${locale}.mdx`), "utf8");
  const source = locale === "fr" ? frenchTypography(raw) : raw;
  const toc = [...source.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), title: m[1] }));
  const minutes = Math.max(1, Math.round(readingTime(source.replace(/<[^>]+>/g, "")).minutes + 2));

  const blocks: Record<string, ReactNode> = {
    places: <PlacesFigure c={c} />,
    calendar: <CalendarFigure c={c} />,
    disciplines: <DisciplinesFigure c={c} />,
    criteria: <CriteriaFigure c={c} />,
    publicTable: <PublicTableFigure c={c} />,
    cta: <CtaBlock content={c} />,
  };

  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: false },
    components: {
      Ref,
      Block: ({ id }: { id: string }) => <>{blocks[id] ?? null}</>,
      Figure: ({ id }: { id: string }) => (
        <Photo c={c} id={id as FigureKey} className="my-10" sizes="(min-width: 768px) 680px, 100vw" />
      ),
      a: ({ href = "", children }: { href?: string; children?: ReactNode }) =>
        href.startsWith("http") ? (
          <a href={href} target="_blank" rel="noopener" data-cta={`out_inline_${slugify(textOf(children))}`}>
            {children}
          </a>
        ) : (
          <Link href={href}>{children}</Link>
        ),
      h2: ({ children }: { children?: ReactNode }) => {
        const id = slugify(textOf(children));
        return (
          <h2 id={id} data-track={id}>
            {children}
          </h2>
        );
      },
    },
  });

  // Headings carry their own numbers (the note refers to "section 4").
  const tocList = (
    <ol className="space-y-3 font-sans text-sm leading-snug">
      {toc.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="text-foreground/70 hover:text-foreground transition-colors">
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main lang={c.htmlLang} className="relative min-h-screen selection:bg-[var(--color-moss)] selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c, toc)) }} />
      <Header />

      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="max-w-3xl pt-10 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 font-sans text-xs uppercase tracking-[0.15em] text-foreground/50">
            <nav aria-label="Breadcrumb">
              <Link href={BRIEFING_PATHS[locale]} className="hover:text-foreground transition-colors">
                &larr; {c.ui.breadcrumb}
              </Link>
            </nav>
            <nav aria-label={c.ui.languageLabel} className="flex items-center gap-3">
              {BRISBANE_LOCALES.map((l, idx) => (
                <span key={l} className="flex items-center gap-3">
                  {idx > 0 && <span className="text-foreground/25">/</span>}
                  {l === locale ? (
                    <span className="text-foreground" aria-current="page">
                      {l.toUpperCase()}
                    </span>
                  ) : (
                    <Link
                      href={BRISBANE_PATHS[l]}
                      hrefLang={ARTICLE_HREFLANG[l]}
                      lang={BRISBANE_CONTENT[l].htmlLang}
                      data-cta={`switch_${l}`}
                      className="hover:text-foreground transition-colors"
                    >
                      {l.toUpperCase()}
                    </Link>
                  )}
                </span>
              ))}
            </nav>
          </div>

          <p className="mt-10 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-moss)] font-semibold">{c.eyebrow}</p>
          <h1 className="mt-4 font-serif text-[2.1rem] sm:text-4xl md:text-5xl leading-[1.12] tracking-tight text-foreground text-balance">
            {c.h1}
          </h1>
          <p className="mt-6 md:mt-8 font-sans text-lg md:text-xl font-light text-foreground/80 leading-relaxed">{c.standfirst}</p>

          <div className={`mt-8 flex items-center gap-4 pb-8 border-b ${border}`}>
            <Image src="/stephane.webp" alt="Stéphane Schwander" width={48} height={48} className="w-12 h-12 rounded-full object-cover object-top shrink-0" />
            <div className="font-sans text-sm leading-snug">
              <Link href="/about" className="text-foreground hover:underline underline-offset-4">
                {c.byline}
              </Link>
              <p className="mt-1 text-xs text-foreground/50">
                <time dateTime={BRISBANE_PUBLISHED}>{c.factsChecked}</time>
                <span className="mx-2 text-foreground/25">/</span>
                {c.minutesRead(minutes)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto md:px-16 mt-8 md:mt-10">
        <Photo
          c={c}
          id="hero"
          priority
          sizes="(min-width: 1280px) 1152px, 100vw"
          imgClassName="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] object-cover"
          className="[&>figcaption]:px-6 md:[&>figcaption]:px-0"
        />
      </div>

      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-[minmax(0,680px)_1fr] lg:gap-16 xl:gap-24 pt-10 md:pt-14 pb-16 md:pb-24">
          <article className="min-w-0 max-w-[680px]">
            <section className={`border ${border} p-5 md:p-7`} aria-labelledby="in-brief">
              <h2 id="in-brief" className={label}>
                {c.ui.inBrief}
              </h2>
              <ul className="mt-4 space-y-3 font-sans text-base leading-relaxed text-foreground/85">
                {c.inBrief.map((it) => (
                  <li key={it.text} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--color-moss)]" aria-hidden="true" />
                    <span>
                      {it.text}
                      <Refs refs={it.refs} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[var(--color-slate)]/40">
              {c.stats.map((s) => (
                <div key={s.label} className={`border-r border-b ${border} px-4 py-4`}>
                  <dt className="font-serif text-3xl leading-none text-foreground">{s.value}</dt>
                  <dd className="mt-2 font-sans text-xs leading-snug text-foreground/65">{s.label}</dd>
                </div>
              ))}
            </dl>

            <details className={`lg:hidden mt-6 border ${border} group`}>
              <summary className="cursor-pointer list-none flex items-center justify-between px-5 py-4 font-sans text-xs uppercase tracking-[0.15em] text-foreground/70">
                {c.ui.toc}
                <span className="text-foreground/40 transition-transform group-open:rotate-45 text-lg leading-none">+</span>
              </summary>
              <div className="px-5 pb-5">{tocList}</div>
            </details>

            <div className="lv-prose mt-10 font-sans">{content}</div>

            <section className={`mt-16 pt-12 border-t ${border}`} data-track="faq">
              <h2 className="font-serif text-2xl md:text-3xl leading-snug text-foreground">{c.ui.faqHeading}</h2>
              <div className="mt-8 space-y-8">
                {c.faq.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-sans text-base md:text-lg font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 font-sans text-base md:text-lg font-light text-foreground/75 leading-relaxed">
                      {f.a}
                      <Refs refs={f.refs} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className={`mt-16 pt-12 border-t ${border}`} aria-labelledby="limits">
              <h2 id="limits" className="font-serif text-2xl leading-snug text-foreground">
                {c.ui.limitsHeading}
              </h2>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-foreground/70">{c.limits}</p>
            </section>

            <section className={`mt-16 border ${border} p-5 md:p-7 flex flex-col sm:flex-row gap-5`}>
              <Image src="/stephane.webp" alt="Stéphane Schwander" width={88} height={88} className="w-20 h-20 rounded-full object-cover object-top shrink-0" />
              <div>
                <p className="font-serif text-xl text-foreground">{c.author.name}</p>
                <p className="mt-1 font-sans text-xs uppercase tracking-[0.15em] text-[var(--color-moss)] font-semibold">{c.author.role}</p>
                <p className="mt-3 font-sans text-sm md:text-base font-light leading-relaxed text-foreground/70">{c.author.bio}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm">
                  <Link href="/about" data-cta="about_author" className="text-foreground underline underline-offset-4 decoration-[var(--color-moss)]">
                    {c.ui.aboutLink} &rarr;
                  </Link>
                  <a href={FOUNDER_SAME_AS[0]} target="_blank" rel="noopener me" data-cta="linkedin" className="text-foreground/70 underline underline-offset-4 decoration-[var(--color-slate)] hover:text-foreground">
                    LinkedIn
                  </a>
                </div>
              </div>
            </section>

            <section className={`mt-16 pt-12 border-t ${border}`} aria-labelledby="sources">
              <h2 id="sources" className="font-serif text-2xl leading-snug text-foreground">
                {c.ui.sourcesHeading}
              </h2>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-foreground/55">{c.sourcesIntro}</p>
              <ol className="mt-6 space-y-2.5 font-sans text-[13px] md:text-sm leading-relaxed text-foreground/65">
                {c.sources.map((s) => (
                  <li key={s.n} id={`source-${s.n}`} className="lv-source flex gap-3 -mx-2 px-2 py-1">
                    <span className="text-[var(--color-moss)] tabular-nums w-6 shrink-0 text-right">{s.n}</span>
                    <span className="min-w-0 break-words">
                      {s.org}.{" "}
                      <a href={s.url} target="_blank" rel="noopener" className="text-foreground/85 underline underline-offset-2 decoration-foreground/25 hover:decoration-foreground">
                        {s.title}
                      </a>
                      . <span className="text-foreground/45">{s.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-28 max-w-[260px]">
              <p className={label}>{c.ui.toc}</p>
              <div className="mt-5">{tocList}</div>
              <div className={`mt-10 pt-8 border-t ${border}`}>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="booking_sidebar" className={`${primaryBtn} w-full px-4 text-xs`}>
                  {c.cta.primary}
                </a>
                <a href="#contact" className="mt-3 block font-sans text-xs text-foreground/50 hover:text-foreground">
                  {c.cta.eyebrow} &darr;
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
      <ArticleTracking article={BRISBANE_ID} locale={locale} />
    </main>
  );
}
