import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import CardCarousel, { type CarouselCard } from "@/components/design/CardCarousel";
import DesignHeader from "@/components/design/DesignHeader";
import ScanReveal from "@/components/design/ScanReveal";
import SiteFooter from "@/components/design/SiteFooter";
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
import studioShow from "@/public/studio-show/cover.jpg";

import styles from "./karlArsch.module.css";

export const metadata: Metadata = {
  title: "Karl Arsch — my first show",
  description: "Case study: Karl Arsch, Noah Boeck's first solo exhibition. Posters, invitation cards, a scanner accident and a mirror.",
};

// All text on this page is Noah's own, from the Figma case study
// "KARL ARSCH — Case Study v2 (personal)". Only the small section labels
// (01–05) and the facts list were added, so the five required parts are clear.

// The four cards in the carousel at the top.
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
            <p className={styles.lede}>Honestly, I had no idea what I was doing.</p>
          </header>

          <CardCarousel cards={pile} label="The four invitation cards" />

          {/* Project at a glance */}
          <section className={styles.section} aria-labelledby="glance">
            <SectionLabel id="glance">
              At a glance
            </SectionLabel>
            <dl className={styles.facts}>
              <Fact term="Project">Karl Arsch, my first solo exhibition</Fact>
              <Fact term="Type">Self-initiated exhibition</Fact>
              <Fact term="Where / when">Watkins 219, Queens University of Charlotte. December 3, 2026, 4 PM</Fact>
              <Fact term="My role">Everything</Fact>
              <Fact term="What I made">
                The artwork, four posters turned into invitation cards, the big scanned poster, the artist statement, the “I ♥ KARL” mirror graphic and the installation
              </Fact>
            </dl>
          </section>

          {/* Brief and concept */}
          <section className={styles.section} aria-labelledby="brief">
            <SectionLabel id="brief">
              Brief and concept
            </SectionLabel>
            <div className={styles.prose}>
              <p>
                I secured the location for my first solo exhibition during Thanksgiving break, cramped into a small Honda with five boys on a ten-hour drive
                down to Tampa. I had about a week until the show, no laptop with me, and no real plan.
              </p>
              <p>
                I worked with what I had. A pen and a sketchbook. I played around with different layouts, lettering, and potential names for the exhibition
                before putting my sketchbook down again and enjoying my break.
              </p>
            </div>

            <div className={styles.sketchbook}>
              <Tilted src={sketchLayouts} r={-2} alt="Sketchbook spread with two poster layouts: an empty frame for the artwork and KARL ARSCH, DEC 3rd, 4 PM, 219 Watkins." />
              <Tilted src={sketchTitles} r={2} alt="Sketchbook page with possible exhibition titles and poster notes in hand lettering." />
              <Tilted src={sketchDetail} r={-3} alt="Sketchbook detail: KARL ARSCH, DEC 3rd, 4 PM, 219 Watkins, A LOOK INTO THE MIND in hand lettering." />
            </div>

            <div className={styles.prose}>
              <p>
                When I got back on Monday, I had only a few days left. Between schoolwork and preparing the exhibition, I needed to keep things simple.
              </p>
              <p>
                I approached the posters almost like birthday party invitations. An artwork, my name, the location, the date, and the time. Nothing crazy. I
                made four different versions and decided to turn them into little cards that I could hand out.
              </p>
            </div>
          </section>

          {/* Process */}
          <section className={styles.section} aria-labelledby="process">
            <SectionLabel id="process">
              Process
            </SectionLabel>

            <div className={styles.posters}>
              <Plain src={cardNoah} alt="Poster: black figure over dripping red paint." sizes="25vw" />
              <Plain src={cardJesus} alt="Poster: pink and yellow painted figure with outstretched arms." sizes="55vw" />
              <Plain src={cardSpezi} alt="Poster: colourful collage around the word Paulaner." sizes="25vw" />
            </div>
            <div className={styles.postersRow2}>
              <Plain src={cardMonster} alt="Poster: black outlined monster on pink paint." sizes="66vw" />
              <Plain src={cardsOnTable} alt="The printed and cut cards lying in a loose fan on a wooden table." sizes="33vw" />
            </div>

            <div className={styles.prose}>
              <p>
                While cutting out the cards, I noticed the scanner right next to me. I thought, why not just throw all the cards onto it and see what
                happens? That’s how the big poster came together.
              </p>
            </div>

            <div className={styles.sheets}>
              <Tilted src={sheetJesus} r={3} alt="Print sheet with eight Jesus cards." small />
              <Tilted src={sheetMonster} r={-2} alt="Print sheet with eight Monster cards." small />
              <Tilted src={sheetNoah} r={1} alt="Print sheet with eight Noah cards." small />
              <Tilted src={sheetSpezi} r={-4} alt="Print sheet with eight Spezi cards." small />
            </div>

            <div className={styles.scanArea}>
              <ScanReveal
                src={scan}
                alt="The big poster: a scan of the cut cards thrown on top of each other on the scanner glass, overlapping at different angles."
              />
            </div>
          </section>

          {/* Final work in use */}
          <section className={styles.section} aria-labelledby="in-use">
            <SectionLabel id="in-use">
              The show
            </SectionLabel>
            <div className={styles.prose}>
              <p>
                From there, the ball kind of got rolling. I handed out the cards, hung up my artwork, wrote my artist statement, and used the vinyl cutter to
                put an “I ♥ KARL” graphic on a mirror I found in the room.
              </p>
            </div>

            <div className={styles.loveKarl}>
              <Image src={iLoveKarl} alt="The “I ♥ KARL” graphic, black, as cut from vinyl." sizes="(max-width: 760px) 90vw, 900px" />
            </div>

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

            <p className={styles.big}>And that was my first show.</p>

            <div className={styles.prose}>
              <p>
                My family wasn’t here to see it, so I built a version of the show on my website that never closes. Anyone can walk through it, wherever they
                are.
              </p>
            </div>
            {/* The studio show is a plain HTML page, so a normal <a> (see app/gallery/Pile.tsx) */}
            <a href="/studio-show" className={styles.studioLink}>
              <Image src={studioShow} alt="The digital studio show seen from above: the room rebuilt in 3D with the works on its walls." sizes="100vw" />
              <span>Walk through the studio show →</span>
            </a>
          </section>

          {/* Reflection and credits */}
          <section className={styles.section} aria-labelledby="reflection">
            <SectionLabel id="reflection">
              Reflection and credits
            </SectionLabel>
            <div className={styles.closing}>
              <p>
                Sometimes we get too caught up in making big design decisions. But this didn’t have to be anything crazy. I didn’t need to reinvent the
                wheel.
              </p>
              <p>I just wanted to do something. And I did.</p>
            </div>
            <dl className={styles.facts}>
              <Fact term="Everything">Noah Boeck (Karl Arsch)</Fact>
              <Fact term="Venue">Watkins 219, Queens University of Charlotte</Fact>
            </dl>
          </section>
        </article>
      </main>

      <SiteFooter next={{ href: designProjectHref("sunday-in-the-park-with-george"), label: "Sunday in the Park with George" }} />
    </div>
  );
}

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={styles.label}>
      {children}
    </h2>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className={styles.fact}>
      <dt>{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// A photo or print lying a little crooked with a paper shadow, like in the Figma file.
function Tilted({ src, alt, r, small }: { src: StaticImageData; alt: string; r: number; small?: boolean }) {
  return (
    <figure className={styles.tilted} style={{ rotate: `${r}deg` }} data-small={small} data-protect>
      <Image src={src} alt={alt} sizes={small ? "(max-width: 760px) 45vw, 280px" : "(max-width: 760px) 90vw, 460px"} />
    </figure>
  );
}

// A straight photo, edge to edge.
function Plain({ src, alt, sizes }: { src: StaticImageData; alt: string; sizes: string }) {
  return (
    <figure className={styles.plain} data-protect>
      <Image src={src} alt={alt} sizes={sizes} />
    </figure>
  );
}
