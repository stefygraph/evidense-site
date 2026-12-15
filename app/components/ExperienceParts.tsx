import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { CASES, CTA, bookingUrl, casePath, type Case } from "@/lib/experience";

// Shared pieces of the "From experience" pages. Server components only:
// every word is in the static HTML, for search engines and LLMs.

export const eyebrowCls =
  "font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-moss)] font-semibold";
export const h2Cls = "font-serif text-2xl md:text-3xl leading-snug text-foreground";
export const bodyCls = "font-sans text-base md:text-lg font-light text-foreground/75 leading-relaxed";
export const linkCls =
  "font-sans text-sm font-medium text-foreground border-b border-foreground/40 pb-1 hover:border-foreground transition-colors";

export function CtaBlock({ campaign }: { campaign: string }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="mt-16 border border-[var(--color-moss)]/60 bg-[var(--color-moss)]/10 p-6 md:p-10"
    >
      <h2 id="cta-heading" className={h2Cls}>
        {CTA.heading}
      </h2>
      <p className={`mt-3 ${bodyCls}`}>{CTA.line}</p>
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <a
          href={bookingUrl(campaign)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-center font-sans text-sm font-semibold uppercase tracking-widest text-background bg-foreground px-7 py-3.5 hover:bg-foreground/85 transition-colors"
        >
          {CTA.button}
        </a>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-sans text-sm text-foreground/75 underline underline-offset-4 decoration-[var(--color-moss)] hover:text-foreground"
        >
          {CTA.secondary}
        </a>
      </div>
    </section>
  );
}

export function CaseCards({ cases, heading }: { cases: Case[]; heading?: string }) {
  return (
    <div>
      {heading && <h2 className={`${h2Cls} mb-6`}>{heading}</h2>}
      <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
        {cases.map((c) => (
          <li key={c.slug}>
            <Link
              href={casePath(c.slug)}
              className="group h-full flex flex-col border border-[var(--color-slate)]/50 p-6 md:p-7 hover:border-[var(--color-moss)] transition-colors"
            >
              <span className="font-sans text-lg font-semibold text-foreground leading-snug">{c.title}</span>
              <span className="mt-2 font-sans text-base font-light text-foreground/70 leading-relaxed flex-1">
                {c.cardLine}
              </span>
              <span className="mt-5 font-sans text-sm text-[var(--color-moss)] brightness-125 group-hover:text-foreground">
                Read the case &rarr;
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function otherCases(slug: string) {
  return CASES.filter((c) => c.slug !== slug);
}
