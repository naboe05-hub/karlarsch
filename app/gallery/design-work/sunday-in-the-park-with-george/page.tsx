import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import ChromolumePlayer, { type Chapter } from "@/components/design/ChromolumePlayer";
import DesignHeader from "@/components/design/DesignHeader";
import DotScrubber from "@/components/design/DotScrubber";
import Drift from "@/components/design/Drift";
import HouseLights from "@/components/design/HouseLights";
import Reveal from "@/components/design/Reveal";
import SiteFooter from "@/components/design/SiteFooter";
import Tilt from "@/components/design/Tilt";
import { designFonts } from "@/app/fonts";
import { designProjectHref } from "@/lib/designWork";

import stage from "@/public/design-work/sunday/stage.jpg";
import posterFinal from "@/public/design-work/sunday/poster_final.jpg";
import moodboard from "@/public/design-work/sunday/moodboard.jpg";
import sketches from "@/public/design-work/sunday/sketches.jpg";
import skLouis from "@/public/design-work/sunday/sk_louis.jpg";
import skGirlUmbrella from "@/public/design-work/sunday/sk_girl_umbrella.jpg";
import skThreeFriends from "@/public/design-work/sunday/sk_three_friends.jpg";
import skGirlFlowers from "@/public/design-work/sunday/sk_girl_flowers.jpg";
import skMotherChild from "@/public/design-work/sunday/sk_mother_child.jpg";
import skDot from "@/public/design-work/sunday/sk_dot.jpg";
import chromoV1 from "@/public/design-work/sunday/chromo_v1.jpg";
import chromoV2Machine from "@/public/design-work/sunday/chromo_v2_machine.jpg";
import chromoV2Explode from "@/public/design-work/sunday/chromo_v2_explode.jpg";
import chromolumeOn from "@/public/design-work/sunday/chromolume-on.png";
import panel1 from "@/public/design-work/sunday/panel_1.jpg";
import panel2 from "@/public/design-work/sunday/panel_2.jpg";
import dotseq1 from "@/public/design-work/sunday/dotseq_1.jpg";
import dotseq2 from "@/public/design-work/sunday/dotseq_2.jpg";
import dotseq3 from "@/public/design-work/sunday/dotseq_3.jpg";
import dotseq4 from "@/public/design-work/sunday/dotseq_4.jpg";

import styles from "./sunday.module.css";

export const metadata: Metadata = {
  title: "Sunday in the Park with George",
  description: "The Chromolume, lightboxes and stage drawings Noah Boeck made for the Queens University production of Sunday in the Park with George.",
};

// The website version: one line of text, then the work speaks.
// (The full written case study lives in the Figma file for class.)

// The four states of the machine, measured in Chromolume7_Final_Preview.mp4 (25 s).
const chapters: Chapter[] = [
  { label: "Running", time: 0 },
  { label: "Signal lost", time: 9.6 },
  { label: "Shutdown", time: 13.2 },
  { label: "Reboot", time: 16.6 },
];

export default function SundayPage() {
  return (
    <HouseLights targetId="chromolume" className={`${styles.page} ${designFonts}`}>
      <DesignHeader inProject />

      <main>
        <article>
          <header className={styles.hero}>
            <h1 className={styles.title}>
              Sunday in the Park
              <br />
              with George
            </h1>
            <p className={styles.lede}>A semester-long collaboration between our design class and the Queens theatre department.</p>
          </header>

          {/* On stage */}
          <Reveal className={styles.stage}>
            <Pic src={stage} alt="The production seen from the audience: actors on a dark stage in front of a large projection screen." sizes="(max-width: 1440px) 100vw, 1300px" priority />
          </Reveal>

          {/* The poster, and Dot drawing herself in */}
          <section className={styles.posterDot} aria-label="Poster and stage drawings">
            <Reveal className={styles.poster}>
              <figure className={styles.figure}>
                <Tilt>
                <Pic
                  src={posterFinal}
                  alt="The final poster: a man and a woman in profile, built from coloured dots, above a park scene, with the title in script lettering."
                  sizes="(max-width: 760px) 90vw, 520px"
                />
                </Tilt>
                <figcaption className={styles.caption}>Final poster we made as a class together</figcaption>
              </figure>
            </Reveal>
            <Reveal className={styles.dot} delay={150}>
              <DotScrubber
                frames={[dotseq1, dotseq2, dotseq3, dotseq4]}
                alts={[
                  "Dot, frame 1 of 4: only the first marks of the parasol.",
                  "Dot, frame 2 of 4: the drawing builds up.",
                  "Dot, frame 3 of 4: most of the figure is there.",
                  "Dot, frame 4 of 4: the finished drawing.",
                ]}
              />
            </Reveal>
          </section>

          {/* The six characters I drew for the stage, scattered like loose sheets */}
          <section className={styles.characters} aria-label="Character drawings">
            {[
              { src: skLouis, alt: "Stippled drawing: a man in a top hat, pointing.", r: -3 },
              { src: skGirlUmbrella, alt: "Stippled drawing: a woman under an open parasol.", r: 2 },
              { src: skThreeFriends, alt: "Stippled drawing: figures sitting together on the grass.", r: -1 },
              { src: skGirlFlowers, alt: "Stippled drawing: a girl sitting, holding flowers.", r: 3 },
              { src: skMotherChild, alt: "Stippled drawing: a small figure in a hat, with a long shadow.", r: -2 },
              { src: skDot, alt: "Stippled drawing: Dot with her parasol.", r: 2 },
            ].map((d, i) => (
              <Reveal key={d.alt} delay={i * 90} className={styles.character}>
                <Drift speed={i % 2 ? -0.05 : 0.05}>
                  <div className={styles.sheet} style={{ rotate: `${d.r}deg` }} data-protect>
                    <Image src={d.src} alt={d.alt} sizes="(max-width: 760px) 45vw, 200px" />
                  </div>
                </Drift>
              </Reveal>
            ))}
          </section>

          {/* First campaign thumbnails + moodboard */}
          <section className={styles.boards} aria-label="Thumbnails and moodboard">
            <Reveal className={styles.thumbs}>
              <Drift speed={-0.1}>
              <div className={styles.sheet} style={{ rotate: "-3deg" }} data-protect>
                <Image src={sketches} alt="Sketchbook page with pencil thumbnails for the campaign and handwritten notes at the bottom." sizes="(max-width: 760px) 70vw, 320px" />
              </div>
              </Drift>
            </Reveal>
            <Reveal className={styles.moodboard} delay={120}>
              <Pic
                src={moodboard}
                alt="Moodboard: La Grande Jatte and Seurat studies next to light installations, projections and lit stage sets."
                sizes="(max-width: 1440px) 75vw, 1000px"
              />
            </Reveal>
          </section>

          {/* How the Chromolume came together: four steps, staggered */}
          <section className={styles.process} aria-label="Chromolume process">
            <Reveal className={styles.p1}>
              <Drift speed={0.04}>
              <Pic src={chromoV1} alt="Mockup of the first idea: a tall metal machine with a large sphere, standing in a dark museum hall among visitors." sizes="(max-width: 760px) 100vw, 760px" />
              </Drift>
            </Reveal>
            <Reveal className={styles.p2}>
              <Drift speed={-0.07}>
              <Pic src={chromoV2Machine} alt="Collage mockup: a pile of old TVs, lamps and electronics on a museum display table, with black-and-white visitors around it." sizes="(max-width: 760px) 100vw, 680px" />
              </Drift>
            </Reveal>
            <Reveal className={styles.p3}>
              <Drift speed={0.06}>
              <Pic src={chromoV2Explode} alt="The same collage with the machine exploding in a fireball." sizes="(max-width: 760px) 100vw, 760px" />
              </Drift>
            </Reveal>
            <Reveal className={styles.p4}>
              <Drift speed={-0.14}>
                <Image src={chromolumeOn} alt="The finished machine, cut out: five old TVs stacked under two lit lamps." className={styles.cutout} sizes="320px" />
              </Drift>
            </Reveal>
          </section>

          {/* The final Chromolume: the page goes dark */}
          <section id="chromolume" className={styles.dark} aria-label="The Chromolume, final animation">
            <ChromolumePlayer
              src="/design-work/sunday/chromolume.mp4"
              poster="/design-work/sunday/chromolume-poster.jpg"
              chapters={chapters}
              description="Animation without sound. The Chromolume, a stack of old televisions with two lamps on top, runs, loses its signal, shuts down and reboots."
            />
          </section>

          {/* The lightboxes */}
          <section className={styles.lightboxes} aria-label="Lightbox designs">
            <Reveal className={styles.panel}>
              <Drift speed={0.05}>
              <Pic src={panel1} alt="Tall lightbox graphic: a grey concrete wall with small sketches on it." sizes="180px" />
              </Drift>
            </Reveal>
            <Reveal className={styles.panel} delay={150}>
              <Drift speed={-0.05}>
              <Pic src={panel2} alt="Second tall lightbox graphic: grey concrete wall with two small sketches." sizes="180px" />
              </Drift>
            </Reveal>
          </section>
        </article>
      </main>

      <SiteFooter next={{ href: designProjectHref("karl-arsch"), label: "Karl Arsch — my first show" }} />
    </HouseLights>
  );
}

function Pic({ src, alt, sizes, priority }: { src: StaticImageData; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className={styles.pic} data-protect>
      <Image src={src} alt={alt} sizes={sizes} priority={priority} />
    </div>
  );
}
