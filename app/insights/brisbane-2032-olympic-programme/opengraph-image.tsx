import { renderOgImage, OG_SIZE } from "@/lib/og";
import { BRISBANE_CONTENT } from "@/lib/articles/brisbane-2032";

export const alt = BRISBANE_CONTENT.en.meta.ogTitle;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: "The Briefing · Brisbane 2032",
    title: BRISBANE_CONTENT.en.meta.ogTitle,
    footer: "evidense.io",
  });
}
