import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { CaseCards, CtaBlock, bodyCls, eyebrowCls } from "../components/ExperienceParts";
import { CASES, EXPERIENCE_PATH, HUB, metaDescription } from "@/lib/experience";

// Meta description: the first sentence of the intro, cut on a sentence boundary.
const DESCRIPTION = metaDescription(HUB.intro[0].split(". ")[0] + ".");
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630 };

export const metadata: Metadata = {
  title: `${HUB.title} | EvidenSe`,
  description: DESCRIPTION,
  alternates: { canonical: EXPERIENCE_PATH },
  openGraph: {
    title: `${HUB.title} | EvidenSe`,
    description: DESCRIPTION,
    type: "website",
    url: EXPERIENCE_PATH,
    siteName: "EvidenSe",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HUB.title} | EvidenSe`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function ExperienceHub() {
  return (
    <main className="relative min-h-screen selection:bg-[var(--color-moss)] selection:text-white">
      <Header />
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="max-w-4xl pt-14 md:pt-20 pb-16 md:pb-24">
          <p className={eyebrowCls}>From experience</p>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight text-foreground text-balance">
            {HUB.title}
          </h1>
          <div className={`mt-8 max-w-3xl space-y-5 ${bodyCls} md:text-xl`}>
            {HUB.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-12">
            <CaseCards cases={CASES} />
          </div>
          <p className={`mt-6 ${bodyCls}`}>{HUB.underCards}</p>

          <div className="max-w-3xl">
            <CtaBlock campaign="experience" />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
