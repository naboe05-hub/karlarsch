import type { StaticImageData } from "next/image";

import cardJesus from "@/public/design-work/karl-arsch/card-jesus.jpg";
import cardMonster from "@/public/design-work/karl-arsch/card-monster.jpg";
import cardNoah from "@/public/design-work/karl-arsch/card-noah.jpg";
import cardSpezi from "@/public/design-work/karl-arsch/card-spezi.jpg";
import sundayPoster from "@/public/design-work/sunday/poster_final.jpg";
import sundayProgram from "@/public/design-work/sunday/program.jpg";
import chromolume from "@/public/design-work/sunday/chromolume-on.png";

// The two case studies in the Design Work section.
// Titles, years and roles come from the Figma case studies; the page text
// itself lives in each project's own page.tsx.
export type DesignProject = {
  slug: string; // the address: /gallery/design-work/<slug>
  title: string;
  shortTitle: string; // for the nav bar
  year: string;
  kind: string; // one short label, e.g. "Theatre production"
  role: string;
};

export const designProjects: DesignProject[] = [
  {
    slug: "sunday-in-the-park-with-george",
    title: "Sunday in the Park with George",
    shortTitle: "Sunday",
    year: "2026",
    kind: "Theatre production",
    role: "Scenic Team · Chromolume, lightboxes, character drawings",
  },
  {
    slug: "karl-arsch",
    title: "Karl Arsch — my first show",
    shortTitle: "Karl Arsch",
    year: "2026",
    kind: "Solo exhibition",
    role: "Everything · posters, cards, statement, installation",
  },
];

export function designProjectHref(slug: string) {
  return `/gallery/design-work/${slug}`;
}

// The Chromolume, cut out, standing on top of the Design Work pile.
export const designPileObject: StaticImageData = chromolume;

// The printed pieces in the Design Work pile underneath it (top sheet first):
// the four invitation cards and the Sunday poster and program.
export const designPileImages: StaticImageData[] = [
  cardNoah,
  sundayPoster,
  cardJesus,
  sundayProgram,
  cardSpezi,
  cardMonster,
];
