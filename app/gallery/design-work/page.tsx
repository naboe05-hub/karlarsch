import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DesignHeader from "@/components/design/DesignHeader";
import SiteFooter from "@/components/design/SiteFooter";
import { designFonts } from "@/app/fonts";
import { designProjectHref, designProjects } from "@/lib/designWork";
import cardJesus from "@/public/design-work/karl-arsch/card-jesus.jpg";
import cardMonster from "@/public/design-work/karl-arsch/card-monster.jpg";
import cardNoah from "@/public/design-work/karl-arsch/card-noah.jpg";
import cardSpezi from "@/public/design-work/karl-arsch/card-spezi.jpg";
import chromolumeOff from "@/public/design-work/sunday/chromolume-off.png";
import chromolumeOn from "@/public/design-work/sunday/chromolume-on.png";
import styles from "./designIndex.module.css";

export const metadata: Metadata = {
  title: "Design Work",
  description: "Two design projects by Noah Boeck: the Chromolume for Sunday in the Park with George, and Karl Arsch, his first solo show.",
};

// The Design Work index. No cards or frames: each project is an object lying
// on the white page, like the piles on the gallery table.
//   Sunday:     the Chromolume, switched off. Hover or focus switches it on.
//   Karl Arsch: the four invitation cards in a little stack that fans out.
export default function DesignWorkPage() {
  const [sunday, karl] = designProjects;
  const cards = [cardMonster, cardSpezi, cardJesus, cardNoah]; // last one lies on top

  return (
    <div className={`${styles.page} ${designFonts}`}>
      <DesignHeader />

      <main className={styles.main}>
        <h1 className={styles.visuallyHidden}>Design Work</h1>

        <ul className={styles.projects}>
          <li>
            <Link href={designProjectHref(sunday.slug)} className={styles.project}>
              <div className={styles.object} data-object="machine">
                <Image src={chromolumeOff} alt="" className={styles.machineOff} sizes="(max-width: 760px) 60vw, 320px" priority />
                <Image src={chromolumeOn} alt="" className={styles.machineOn} sizes="(max-width: 760px) 60vw, 320px" />
              </div>
              <h2 className={styles.title}>{sunday.title}</h2>
            </Link>
          </li>
          <li>
            <Link href={designProjectHref(karl.slug)} className={styles.project}>
              <div className={styles.object} data-object="cards">
                {cards.map((card, i) => (
                  <Image
                    key={i}
                    src={card}
                    alt=""
                    className={styles.card}
                    data-landscape={card.width > card.height}
                    style={{ "--i": i } as React.CSSProperties}
                    sizes="(max-width: 760px) 50vw, 260px"
                    priority={i === cards.length - 1}
                  />
                ))}
              </div>
              <h2 className={styles.title}>{karl.title}</h2>
            </Link>
          </li>
        </ul>
      </main>

      <SiteFooter />
    </div>
  );
}
