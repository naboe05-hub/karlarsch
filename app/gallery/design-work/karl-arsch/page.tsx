import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import CardCarousel, { type CarouselCard } from "@/components/design/CardCarousel";
import DesignHeader from "@/components/design/DesignHeader";
import Drift from "@/components/design/Drift";
import Reveal from "@/components/design/Reveal";
import ScanReveal from "@/components/design/ScanReveal";
import SiteFooter from "@/components/design/SiteFooter";
import Tilt from "@/components/design/Tilt";
import { designFonts } from "@/app/fonts";
import { designProjectHref } from "@/lib/designWork";

import cardJesus from "@/public/design-work/karl-arsch/card-jesus.jpg";
import cardMonster from "@/public/design-work/karl-arsch/card-monster.jpg";
import cardNoah from "@/public/design-work/karl-arsch/card-noah.jpg";
import cardSpezi from "@/public/design-work/karl-arsch/card-spezi.jpg";
import sketchLayouts from "@/public/design-work/karl-arsch/sketch-layouts.jpg";
import sketchTitles from "@/public/design-work/karl-arsch/sketch-titles.jpg";
import sketchDetail from "@/public/design-work/karl-arsch/sketch-detail.jpg";
import cardsOnTable from "@/public/design-work/karl-arsch/cards-on-table.jpg";
import sheetJesus from "@/public/design-work/karl-arsch/sheet-jesus.jpg";
import sheetMonster from "@/public/design-work/karl-arsch/sheet-monster.jpg";
import sheetNoah from "@/public/design-work/karl-arsch/sheet-noah.jpg";
import sheetSpezi from "@/public/design-work/karl-arsch/sheet-spezi.jpg";
import scan from "@/public/design-work/karl-arsch/scan.jpg";
import iLoveKarl from "@/public/design-work/karl-arsch/i-love-karl.png";
import mirror from "@/public/design-work/karl-arsch/mirror.jpg";
import statement from "@/public/design-work/karl-arsch/artist-statement.jpg";
import mainWall from "@/public/design-work/karl-arsch/main-wall.jpg";
import roomOverview from "@/public/design-work/karl-arsch/room-overview.jpg";
import windowWall from "@/public/design-work/karl-arsch/window-wall.jpg";
import twoPaintings from "@/public/design-work/karl-arsch/two-paintings.jpg";
import windowWallRadiator from "@/public/design-work/karl-arsch/window-wall-radiator.jpg";
import group from "@/public/design-work/karl-arsch/group.jpg";
import studioShow from "@/public/studio-show/cover.jpg";

import styles from "./karlArsch.module.css";

export const metadata: Metadata = {
  title: "Karl Arsch — my first show",
  description: "Karl Arsch, Noah Boeck's first solo exhibition: posters, invitation cards, a scanner accident, a mirror and the room.",
};

// The website version: just the title, then the work.
// (The full written case study lives in the Figma file for class.)

const pile: CarouselCard[] = [
  { name: "Jesus", src: cardJesus, alt: "Invitation card with a pink and yellow painted figure with outstretched arms, KARL ARSCH set vertically in black." },
  { name: "Noah", src: cardNoah, alt: "Invitation card with a black figure over dripping red paint, KARL ARSCH set vertically in dark red." },
  { name: "Spezi", src: cardSpezi, alt: "Invitation card with a colourful collage around the word Paulaner, KARL ARSCH set vertically in blue." },
  { name: "Monster", src: cardMonster, alt: "Invitation card with a black outlined monster on pink paint, KARL ARSCH set vertically in pink." },
];

export default function KarlArschPage() {
  return (
    <div className={`${styles.page} ${designFonts}`}>
      <DesignHeader inProject />

      <main>
        <article>
          <header className={styles.hero}>
            <h1 className={styles.title}>
              Karl Arsch
              <br />
              my first show
            </h1>
          </header>

          <CardCarousel cards={pile} label="The four invitation cards" />

          {/* Sketchbook */}
          <section className={styles.sketchbook} aria-label="Sketchbook">
            <Tilted src={sketchLayouts} r={-2} alt="Sketchbook spread with two poster layouts: an empty frame for the artwork and KARL ARSCH, DEC 3rd, 4 PM, 219 Watkins." />
            <Tilted src={sketchTitles} r={2} delay={120} alt="Sketchbook page with possible exhibition titles and poster notes in hand lettering." />
            <Tilted src={sketchDetail} r={-3} delay={240} alt="Sketchbook detail: KARL ARSCH, DEC 3rd, 4 PM, 219 Watkins, A LOOK INTO THE MIND in hand lettering." />
          </section>

          {/* Posters, edge to edge */}
          <section className={styles.posters} aria-label="Posters">
            <div className={styles.row1}>
              <Plain src={cardNoah} alt="Poster: black figure over dripping red paint." sizes="25vw" />
              <Plain src={cardJesus} alt="Poster: pink and yellow painted figure with outstretched arms." sizes="55vw" />
              <Plain src={cardSpezi} alt="Poster: colourful collage around the word Paulaner." sizes="25vw" />
            </div>
            <div className={styles.row2}>
              <Plain src={cardMonster} alt="Poster: black outlined monster on pink paint." sizes="66vw" />
              <Plain src={cardsOnTable} alt="The printed and cut cards lying in a loose fan on a wooden table." sizes="33vw" />
            </div>
          </section>

          {/* The four print sheets, then the scan */}
          <section className={styles.sheets} aria-label="Print sheets">
            <Tilted src={sheetJesus} r={3} small alt="Print sheet with eight Jesus cards." />
            <Tilted src={sheetMonster} r={-2} small delay={100} alt="Print sheet with eight Monster cards." />
            <Tilted src={sheetNoah} r={1} small delay={200} alt="Print sheet with eight Noah cards." />
            <Tilted src={sheetSpezi} r={-4} small delay={300} alt="Print sheet with eight Spezi cards." />
          </section>

          <div className={styles.scanArea}>
            <ScanReveal src={scan} alt="The big poster: a scan of the cut cards thrown on top of each other on the scanner glass, overlapping at different angles." />
          </div>

          {/* The show */}
          <Reveal className={styles.loveKarl}>
            <Drift speed={-0.08}>
              <Image src={iLoveKarl} alt="The “I ♥ KARL” graphic, black, as cut from vinyl." sizes="(max-width: 760px) 90vw, 900px" />
            </Drift>
          </Reveal>

          <section className={styles.room} aria-label="The exhibition">
            <div className={styles.pair}>
              <Plain src={mirror} alt="The mirror with the I ♥ KARL vinyl, next to artworks on the wall above a radiator." sizes="66vw" />
              <Plain src={statement} alt="The printed artist statement, “KARL ARSCH — What does that even mean?”" sizes="33vw" />
            </div>
            <Plain src={mainWall} alt="The main wall in Watkins 219: a large painting in the middle, a poster and a smaller work to the right." sizes="100vw" />
            <div className={styles.grid2}>
              <Plain src={roomOverview} alt="Overview of the room: wooden floor, white walls with works hung around." sizes="50vw" />
              <Plain src={windowWall} alt="The window wall with three works between and below the windows." sizes="50vw" />
              <Plain src={twoPaintings} alt="Two paintings side by side on a white wall: a red swirl and a yellow and black figure." sizes="50vw" />
              <Plain src={windowWallRadiator} alt="The second window wall with works over a radiator." sizes="50vw" />
            </div>
            <Plain src={group} alt="Ten people standing together in the room, the works on the walls behind them." sizes="100vw" />
          </section>

          {/* The show, rebuilt in 3D on this site. The studio show is a plain HTML page, so a normal <a>. */}
          <Reveal>
            <a href="/studio-show" className={styles.studioLink}>
              <Tilt className={styles.studioTilt}>
                <Image src={studioShow} alt="The digital studio show seen from above: the room rebuilt in 3D with the works on its walls." sizes="100vw" />
              </Tilt>
              <span>Walk through the studio show →</span>
            </a>
          </Reveal>
        </article>
      </main>

      <SiteFooter next={{ href: designProjectHref("sunday-in-the-park-with-george"), label: "Sunday in the Park with George" }} />
    </div>
  );
}

// A print or photo lying a little crooked with a paper shadow.
// Point at it and it straightens and lifts. It also drifts a little while scrolling.
function Tilted({ src, alt, r, small, delay }: { src: StaticImageData; alt: string; r: number; small?: boolean; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Drift speed={r > 0 ? 0.05 : -0.05}>
        <figure className={styles.tilted} style={{ rotate: `${r}deg` }} data-protect>
          <Image src={src} alt={alt} sizes={small ? "(max-width: 760px) 45vw, 280px" : "(max-width: 760px) 90vw, 460px"} />
        </figure>
      </Drift>
    </Reveal>
  );
}

// A straight photo, edge to edge.
function Plain({ src, alt, sizes }: { src: StaticImageData; alt: string; sizes: string }) {
  return (
    <Reveal className={styles.plain}>
      <figure data-protect>
        <Image src={src} alt={alt} sizes={sizes} />
      </figure>
    </Reveal>
  );
}
