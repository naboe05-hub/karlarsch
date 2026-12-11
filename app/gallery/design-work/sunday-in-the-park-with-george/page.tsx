import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import ChromolumePlayer, { type Chapter } from "@/components/design/ChromolumePlayer";
import DesignHeader from "@/components/design/DesignHeader";
import DotScrubber from "@/components/design/DotScrubber";
import SiteFooter from "@/components/design/SiteFooter";
import { designFonts } from "@/app/fonts";
import { designProjectHref } from "@/lib/designWork";

import stage from "@/public/design-work/sunday/stage.jpg";
import posterFinal from "@/public/design-work/sunday/poster_final.jpg";
import skDot from "@/public/design-work/sunday/sk_dot.jpg";
import moodboard from "@/public/design-work/sunday/moodboard.jpg";
import sketches from "@/public/design-work/sunday/sketches.jpg";
import conceptPoster from "@/public/design-work/sunday/concept_poster.jpg";
import critique from "@/public/design-work/sunday/critique.jpg";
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
import skLouis from "@/public/design-work/sunday/sk_louis.jpg";
import skGirlUmbrella from "@/public/design-work/sunday/sk_girl_umbrella.jpg";
import skThreeFriends from "@/public/design-work/sunday/sk_three_friends.jpg";
import skGirlFlowers from "@/public/design-work/sunday/sk_girl_flowers.jpg";
import skMotherChild from "@/public/design-work/sunday/sk_mother_child.jpg";
import bannerFinal from "@/public/design-work/sunday/banner_final.jpg";
import postcardFinal from "@/public/design-work/sunday/postcard_final.jpg";
import bannerPhoto from "@/public/design-work/sunday/banner.jpg";
import program from "@/public/design-work/sunday/program.jpg";

import styles from "./sunday.module.css";

export const metadata: Metadata = {
  title: "Sunday in the Park with George",
  description: "Case study: the Chromolume and lightbox graphics Noah Boeck designed for the Queens University production of Sunday in the Park with George.",
};

// All text on this page is Noah's own, from the Figma case study
// "Case Study – Sunday in the Park with George (Desktop 1440)".

// The four states of the machine (names from the Figma file). Times were
// measured in the animation file (Chromolume7_Final_Preview.mp4, 25 s).
const chapters: Chapter[] = [
  { label: "Running", time: 0 },
  { label: "Signal lost", time: 9.6 },
  { label: "Shutdown", time: 13.2 },
  { label: "Reboot", time: 16.6 },
];

export default function SundayPage() {
  return (
    <div className={`${styles.page} ${designFonts}`}>
      <DesignHeader inProject />

      <main>
        <article>
          {/* Hero */}
          <header className={styles.hero}>
            <h1 className={styles.title}>
              Sunday in the Park
              <br />
              with George
            </h1>
            <p className={styles.lede}>
              A semester-long collaboration between our design class and the Queens theatre department. I was on the Scenic Team. My main pieces were the
              Chromolume, the light machine George builds in Act II, and the lightbox graphics.
            </p>
            <Figure
              src={stage}
              alt="The production seen from the audience: actors on a dark stage in front of a large projection screen."
              sizes="(max-width: 1440px) 100vw, 1200px"
              priority
            />
          </header>

          {/* 01 — Project at a glance */}
          <Row id="glance" heading="Project at a glance">
            <dl className={styles.facts}>
              <Fact term="Project">Sunday in the Park with George, music and lyrics by Stephen Sondheim, book by James Lapine</Fact>
              <Fact term="Type">University theatre production: campaign and stage design</Fact>
              <Fact term="Client">
                Queens University theatre department. Laurence Cox (Director), Dr. Justin Smith (Musical Director), Lindsey Lefler (Stage Manager)
              </Fact>
              <Fact term="Where / when">Sandra Levine Theatre, Gambrell Center, Queens University of Charlotte. November 14 and 15, 2026</Fact>
              <Fact term="Course">Topics in Graphic Design (GDN 429), Fall 2026</Fact>
              <Fact term="My role">
                <strong>Scenic Team</strong>
              </Fact>
              <Fact term="What I made">
                Chromolume design and animation · lightbox graphics (my side) · pencil character drawings for the stage. As part of the team: concept
                development, research, poster, social graphics, street banner, program cover and other scenic pieces.
              </Fact>
              <Fact term="Tools">After Effects, Photoshop, Illustrator</Fact>
            </dl>
          </Row>

          {/* 02 — Brief and concept */}
          <Row id="brief" heading="Brief and concept">
            <p>
              The director’s problem was simple: a musical from 1984 about a painter from the 1880s doesn’t sell itself to Gen Z. Our class was asked to make
              the show feel relevant to students without losing what it is.
            </p>
            <p>
              The audience was Queens students first, then faculty, staff and the wider campus community. Everyone in the class pitched their own concept and
              mockups. We voted on the strongest one, then pulled in pieces from other people’s ideas, so the final direction was a real group effort.
            </p>
            <p>
              The play itself gave us the idea. Act I is Seurat painting La Grande Jatte one dot at a time. Act II jumps a hundred years to his
              great-grandson, an artist who works with light and technology. So everything we made followed one line: point, pixel, light. Seurat’s dots
              turn into pixels, and the pixels turn into light.
            </p>
          </Row>

          <Row>
            <blockquote className={styles.quote}>
              <p>“Same story. A new perspective.”</p>
            </blockquote>
            <p>
              That was my concept statement. Kat Bolt’s concept builder asked the other big question: what are we truly made of? I aimed for about 60%
              original world and 40% contemporary, modern enough to catch a student’s eye, close enough to Seurat that it still feels like this play.
            </p>
          </Row>

          <div className={`${styles.wide} ${styles.pairPosterDot}`}>
            <Figure
              src={posterFinal}
              alt="The final poster: a man and a woman in profile, built from coloured dots, above a park scene, with the title in script lettering."
              sizes="(max-width: 760px) 100vw, 545px"
              caption="The final poster. Everyone in the class pitched a concept, we voted, then combined elements from several of them. I worked on the campaign as part of the team."
            />
            <Figure
              src={skDot}
              alt="Stippled drawing of Dot in a long bustled dress, holding a parasol."
              sizes="(max-width: 760px) 100vw, 631px"
              caption="Dot, one of the six characters I drew for the stage."
            />
          </div>

          <div className={styles.wide}>
            <Figure
              src={moodboard}
              alt="Moodboard: La Grande Jatte and Seurat studies next to light installations, projections and lit stage sets."
              sizes="(max-width: 1440px) 100vw, 1200px"
              caption="Moodboard"
            />
          </div>

          <div className={`${styles.wide} ${styles.three}`}>
            <Figure
              src={sketches}
              alt="Sketchbook page with pencil thumbnails for the campaign and handwritten notes at the bottom."
              sizes="(max-width: 760px) 100vw, 384px"
              caption="My first thumbnails for the campaign. The notes at the bottom (floating projections, glowing dots, an LED-lit banner) are where my interest in light started."
            />
            <Figure
              src={conceptPoster}
              alt="Noah’s concept poster: a woman in a hat from the painting dissolving into coloured dots and spheres, next to the title in tall white capitals."
              sizes="(max-width: 760px) 100vw, 384px"
              caption="My own poster concept from the first round. It didn’t win the vote, but the dissolving figure is the point-to-pixel idea in one image."
            />
            <Figure
              src={critique}
              alt="Three poster concepts projected on a whiteboard, surrounded by red marker notes from the critique."
              sizes="(max-width: 760px) 100vw, 384px"
              caption="Class critique of poster concepts by classmates, with our instructor’s notes."
            />
          </div>

          {/* 03 — Process and collaboration */}
          <Row id="process" heading="Process and collaboration">
            <p>
              For the Chromolume I had full creative freedom, which is why it was the most interesting part of the project for me. Researching other
              productions, I noticed most of them repeat what has already been done. I didn’t want another version of something that exists. I wanted to
              bring something fresh.
            </p>
          </Row>

          <div className={styles.rounds}>
            <Round
              src={chromoV1}
              alt="Mockup of the first idea: a tall metal machine with a large sphere, standing in a dark museum hall among visitors."
              title="The spinning Chromolume"
              text="My first idea was this spinning Chromolume. I liked the visual, but the more I looked at other productions, the more I realized it was still too close to what they had done."
            />
            <Round
              src={chromoV2Machine}
              alt="Collage mockup: a pile of old TVs, lamps and electronics on a museum display table, with black-and-white visitors around it."
              title="A pile of 80s junk"
              text="So I went somewhere else: a pile of old 1980s electronic junk. I tried out components and compositions in still images first, then built it up with TVs, lamps and other electronics until it felt like a machine someone actually made."
            />
            <Round
              src={chromoV2Explode}
              alt="The same collage with the machine exploding in a fireball."
              title="Testing the breakdown"
              text="In stills I also pushed the breakdown as far as it would go. In the animation it builds up step by step instead, so the audience watches the machine lose control."
            />
            <Round
              src={chromolumeOn}
              cutout
              alt="The finished machine, cut out: five old TVs stacked under two lit lamps, graphics on the screens."
              title="Bringing it to life"
              text="Once I was happy with the composition, I started animating it. The malfunction was my favorite part to build: lighting, movement, sparks and glitches, then a reboot. It’s delivered at 960 × 388 px with a transparent background so it sits inside the projection."
            />
          </div>

          <Row heading="The lightboxes: learning to simplify">
            <p>
              The lightboxes were the opposite of the Chromolume. My final graphics are simple: concrete walls with sketches on them, used in the museum
              scenes and in George’s studio. The boxes were printed on both sides. I designed one side and a classmate designed the other.
            </p>
            <p>
              Early in the semester I had big ideas for almost everything. As the show got closer, I learned that a finished design that works is worth more
              than the most ambitious one. These are simple, and that’s exactly why they worked.
            </p>
          </Row>

          <div className={styles.wide}>
            <figure className={styles.panels} data-protect>
              <div className={styles.panelPair}>
                <Image src={panel1} alt="Tall lightbox graphic: a grey concrete wall with small sketches on it." sizes="160px" />
                <Image src={panel2} alt="Second tall lightbox graphic: grey concrete wall with two small sketches." sizes="160px" />
              </div>
              <figcaption>My two lightbox designs. Both were used on stage.</figcaption>
            </figure>
          </div>

          <Row heading="Working with the team and the client">
            <p>
              Feedback came from two sides: class critiques, where notes like “combo of old &amp; new” and “most different from what’s expected” stuck with
              me, and the theatre team.
            </p>
            <p>
              The hard part was timing. Communication wasn’t always consistent, some deliverables weren’t clearly defined, and we often had to wait for
              answers before we could keep going. Some designs didn’t get used, and the lightboxes had physical problems close to opening.
            </p>
          </Row>

          {/* 04 — Final work in use */}
          <Row id="in-use" heading="Final work in use">
            <p>
              I also drew six figures from the painting in pencil. On stage they build up stroke by stroke on the projection screen, like a sketch being made
              in front of the audience.
            </p>
          </Row>

          <div className={styles.wide}>
            <DotScrubber
              frames={[dotseq1, dotseq2, dotseq3, dotseq4]}
              alts={[
                "Dot, frame 1 of 4: only the first marks of the parasol.",
                "Dot, frame 2 of 4: the drawing builds up.",
                "Dot, frame 3 of 4: most of the figure is there.",
                "Dot, frame 4 of 4: the finished drawing.",
              ]}
            />
            <div className={styles.six} data-protect>
              {[
                { src: skLouis, alt: "Stippled drawing: a man in a top hat, pointing." },
                { src: skGirlUmbrella, alt: "Stippled drawing: a woman under an open parasol." },
                { src: skThreeFriends, alt: "Stippled drawing: figures sitting together on the grass." },
                { src: skGirlFlowers, alt: "Stippled drawing: a girl sitting, holding flowers." },
                { src: skMotherChild, alt: "Stippled drawing: a small figure in a hat, with a long shadow." },
                { src: skDot, alt: "Stippled drawing: Dot with her parasol." },
              ].map((s) => (
                <Image key={s.alt} src={s.src} alt={s.alt} sizes="(max-width: 760px) 30vw, 184px" />
              ))}
            </div>
          </div>

          {/* The Chromolume, final: the page goes dark, like the house lights going down */}
          <section className={styles.dark} aria-labelledby="chromolume">
            <div className={styles.darkInner}>
              <div className={styles.rowGrid}>
                <h2 id="chromolume" className={styles.h2}>
                  The Chromolume, final
                </h2>
                <div className={styles.body}>
                  <p>
                    The finished animation runs about a minute and a half. The machine works, breaks down in front of the museum crowd, and comes back. It’s
                    the piece I’m most proud of. It took the most work, it felt like a new take, and people responded well to it.
                  </p>
                </div>
              </div>
              <ChromolumePlayer
                src="/design-work/sunday/chromolume.mp4"
                poster="/design-work/sunday/chromolume-poster.jpg"
                chapters={chapters}
                description="Animation without sound. The Chromolume, a stack of old televisions with two lamps on top, runs, loses its signal, shuts down and reboots."
              />
            </div>
          </section>

          <div className={`${styles.wide} ${styles.whoDidWhat}`}>
            <div className={styles.box}>
              <h3>What I did</h3>
              <ul>
                <li>The Chromolume: concept, design and animation</li>
                <li>Pencil drawings of six characters for the stage</li>
                <li>My side of the lightbox graphics</li>
              </ul>
            </div>
            <div className={styles.box}>
              <h3>What the team did</h3>
              <ul>
                <li>The whole class (me included): concept development, research, poster, postcard, social graphics, Selwyn Avenue banner, program cover</li>
                <li>Kat Bolt: the “What are we truly made of?” concept builder</li>
                <li>A classmate: the other side of the lightboxes · theatre crew: building, installing and running the projections</li>
              </ul>
            </div>
          </div>

          <Row heading="The campaign in use" small>
            <p>
              We designed the whole campaign as a class: poster, postcard, street banner, program and social media. This is what people saw around campus and
              held in their hands before the show.
            </p>
          </Row>

          <div className={styles.wide}>
            <Figure
              src={bannerFinal}
              alt="The street banner design: the title on the left, the two dotted faces on the right, a park and river below."
              sizes="(max-width: 1440px) 100vw, 1200px"
              caption="The Selwyn Avenue street banner. It had to read from the sidewalk, so the title and the two faces carry it."
            />
          </div>
          <div className={`${styles.wide} ${styles.three}`}>
            <Figure src={postcardFinal} alt="The postcard: the title, show dates and the two dotted faces." sizes="(max-width: 760px) 100vw, 384px" caption="The postcard." />
            <Figure src={bannerPhoto} alt="The banner mounted in a frame under a tree beside the sidewalk on Selwyn Avenue." sizes="(max-width: 760px) 100vw, 384px" caption="The banner installed on Selwyn Avenue." />
            <Figure src={program} alt="The program cover: the title in script lettering above a dotted tree and lamp post." sizes="(max-width: 760px) 100vw, 300px" caption="The program cover." />
          </div>

          {/* 05 — Reflection and credits */}
          <Row id="reflection" heading="Reflection">
            <p>Seeing our designs actually used on stage was the best part. It felt completely different from a normal class assignment.</p>
            <p>The last week was the most stressful. What made the project fun anyway was the team. We supported each other the whole way.</p>
            <p>I’ll be honest about my part too. Sometimes I rushed my work or could have communicated better.</p>
            <p>
              Next time I’d set clear deliverables from the start, have regular check-ins and make sure everyone knows what they’re responsible for. I’d also
              balance my ambitions with the production timeline earlier. Looking back, the Chromolume and the lightboxes show two sides of how I work: one is
              about experimenting, the other about finding what the production actually needs.
            </p>
          </Row>

          <Row heading="My Takeaways" small>
            <ul className={styles.takeaways}>
              <li>Get deliverables and specs in writing before designing</li>
              <li>Short weekly check-ins with the team</li>
              <li>Test work in the real space as early as possible</li>
              <li>Keep source files editable and organized, so late changes are fast</li>
            </ul>
          </Row>

          <section className={styles.credits} aria-labelledby="credits">
            <h2 id="credits" className={styles.creditsTitle}>
              Credits
            </h2>
            <dl>
              <Fact term="Client">Laurence Cox, Director · Dr. Justin Smith, Musical Director · Lindsey Lefler, Stage Manager</Fact>
              <Fact term="My work">Noah Boeck: Chromolume design and animation, lightbox graphics (one side), character drawings</Fact>
              <Fact term="Concept builder">Kat Bolt</Fact>
              <Fact term="Campaign">GDN 429 class: concept, poster, postcard, banner, program, social media</Fact>
              <Fact term="Course">Topics in Graphic Design, Queens University of Charlotte · Mike Wirth</Fact>
              <Fact term="Photos">Stage and banner photos: [photographer] · Chromolume stills: from my animation file</Fact>
              <Fact term="Artwork">Georges Seurat, studies and A Sunday on La Grande Jatte (public domain)</Fact>
            </dl>
          </section>
        </article>
      </main>

      <SiteFooter next={{ href: designProjectHref("karl-arsch"), label: "Karl Arsch — my first show" }} />
    </div>
  );
}

// Two columns like the Figma file: heading on the left (360), text on the right (760).
function Row({ id, heading, small, children }: { id?: string; heading?: string; small?: boolean; children: React.ReactNode }) {
  return (
    <section className={styles.row} aria-labelledby={id}>
      <div className={styles.rowGrid}>
        <div>
          {heading && (
            <h2 id={id} className={small ? styles.h3 : styles.h2}>
              {heading}
            </h2>
          )}
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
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

function Figure({
  src,
  alt,
  sizes,
  caption,
  priority,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure className={styles.figure} data-protect>
      <Image src={src} alt={alt} sizes={sizes} priority={priority} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// One step of the Chromolume's development. The steps zig-zag (picture left,
// then right). `cutout` = a transparent picture with no frame around it.
function Round({ src, alt, title, text, cutout }: { src: StaticImageData; alt: string; title: string; text: string; cutout?: boolean }) {
  return (
    <div className={styles.round}>
      <figure className={styles.figure} data-cutout={cutout} data-protect>
        <Image src={src} alt={alt} sizes="(max-width: 760px) 100vw, 760px" />
      </figure>
      <div>
        <h3 className={styles.roundTitle}>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}
