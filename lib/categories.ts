// The collections in the gallery, in the order they appear.
// Renaming a collection = change its title. Reordering = move its line.
// To add a new one: add its slug to CategorySlug, then add an entry below.

// Every allowed category slug. TypeScript uses this list to catch typos,
// e.g. category: "printmaking" on an artwork would show an error.
export type CategorySlug =
  | "printmaking-multimedia"
  | "seven-canvases"
  | "experimental-study"
  | "design-work"
  | "photography-digital"
  | "studio-show";

export type Category = {
  slug: CategorySlug; // used in the address, e.g. /gallery/design-work
  title: string;
  year?: string; // optional
  // "wall" = flat works on the wall, "3d" = the 3D viewer,
  // "room" = a separate page outside the gallery, opened from its pile (see href)
  // "design" = the Design Work section, with its own pages in app/gallery/design-work/
  kind: "wall" | "3d" | "room" | "design";
  href?: string; // only for "room" and "design": where the pile leads
  description?: string; // optional, one short sentence
};

export const categories: Category[] = [
  { slug: "printmaking-multimedia", title: "Printmaking & Multimedia", year: "2026", kind: "wall" },
  { slug: "seven-canvases", title: "Seven Canvases", year: "2026", kind: "3d" },
  { slug: "experimental-study", title: "Experimental Study", year: "2026", kind: "wall" },
  { slug: "design-work", title: "Design Work", year: "2026", kind: "design", href: "/gallery/design-work" },
  { slug: "photography-digital", title: "Photography", kind: "wall" },
  // The playable 3D room in public/studio-show/
  { slug: "studio-show", title: "KARL ARSCH Studio Show", year: "2026", kind: "room", href: "/studio-show" },
];

// Finds a category by its slug, or returns undefined if there is none.
export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
