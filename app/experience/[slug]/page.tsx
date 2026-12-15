import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import {
  CaseCards,
  CtaBlock,
  bodyCls,
  eyebrowCls,
  h2Cls,
  linkCls,
  otherCases,
} from "../../components/ExperienceParts";
import { CASES, casePath, getCase, metaDescription } from "@/lib/experience";

// One template for the four cases, in the order set by the brief:
// eyebrow, H1, the decision, what I did, what I learned, when this
// matters, how EvidenSe helps, FAQ, CTA, other decisions.

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630 };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  const title = `${c.title} | EvidenSe`;
  const description = metaDescription(c.decision);
  return {
    title,
    description,
    alternates: { canonical: casePath(c.slug) },
    openGraph: { title, description, type: "article", url: casePath(c.slug), siteName: "EvidenSe", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((t) => (
        <li key={t} className={`flex gap-3 ${bodyCls}`}>
          <span className="mt-[0.8em] h-px w-3 shrink-0 bg-[var(--color-moss)]" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ExperienceCase({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();

  // FAQPage only, word for word as on the page. Nothing the page does not show.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="relative min-h-screen selection:bg-[var(--color-moss)] selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <article className="max-w-3xl pt-14 md:pt-20 pb-16 md:pb-24">
          <nav aria-label="Breadcrumb" className="font-sans text-xs uppercase tracking-[0.15em] text-foreground/50">
            <Link href="/experience" className="hover:text-foreground transition-colors">
              &larr; From experience
            </Link>
          </nav>

          <p className={`mt-10 ${eyebrowCls}`}>From experience</p>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight text-foreground text-balance">
            {c.title}
          </h1>

          <section aria-labelledby="decision" className="mt-10 border-l-2 border-[var(--color-moss)] pl-5 md:pl-7">
            <h2 id="decision" className="font-sans text-xs uppercase tracking-[0.15em] text-foreground/50">
              The decision
            </h2>
            <p className="mt-3 font-serif text-xl md:text-2xl leading-snug text-foreground">{c.decision}</p>
          </section>

          <section className="mt-14">
            <h2 className={h2Cls}>What I did</h2>
            <div className={`mt-5 space-y-5 ${bodyCls}`}>
              {c.did.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className={h2Cls}>What I learned</h2>
            <Bullets items={c.learned} />
          </section>

          <section className="mt-14">
            <h2 className={h2Cls}>When this matters for you</h2>
            <Bullets items={c.matters} />
          </section>

          <section className="mt-14">
            <h2 className={h2Cls}>How EvidenSe helps</h2>
            {c.help.intro && <p className={`mt-5 ${bodyCls}`}>{c.help.intro}</p>}
            {c.help.items && <Bullets items={c.help.items} />}
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
              {c.links.map((l) =>
                l.external ? (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className={linkCls}>
                    {l.label} &rarr;
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className={linkCls}>
                    {l.label} &rarr;
                  </Link>
                )
              )}
            </div>
          </section>

          <section className="mt-16 pt-12 border-t border-[var(--color-slate)]/40">
            <h2 className={h2Cls}>Questions</h2>
            <div className="mt-8 space-y-8">
              {c.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-sans text-base md:text-lg font-semibold text-foreground">{f.q}</h3>
                  <p className={`mt-2 ${bodyCls}`}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <CtaBlock campaign={c.slug} />

          <section className="mt-16 pt-12 border-t border-[var(--color-slate)]/40">
            <CaseCards cases={otherCases(c.slug)} heading="Other decisions" />
          </section>
        </article>
      </div>
      <Footer />
    </main>
  );
}
