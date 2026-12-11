import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/design/SiteFooter";
import SiteNav from "@/components/design/SiteNav";
import styles from "@/components/design/simplePage.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "About Noah Boeck (Karl Arsch): graphic design student and artist at Queens University of Charlotte.",
};

// TODO (Noah): replace everything marked in yellow with your own words.
// The course needs a 75–150 word bio plus education, work, skills and software.
export default function AboutPage() {
  return (
    <div className={styles.page}>
      <SiteNav title="About" />
      <main className={styles.main}>
        <h1 className={styles.h1}>About</h1>
        <p className={styles.lead}>
          <span className={styles.todo}>[Your bio, 75–150 words, in your own words.]</span>
        </p>

        <h2 className={styles.h2}>Education</h2>
        <p className={styles.text}>
          <span className={styles.todo}>[e.g. BFA Graphic Design, minor in General Business, Queens University of Charlotte, expected …]</span>
        </p>

        <h2 className={styles.h2}>Work</h2>
        <p className={styles.text}>
          <span className={styles.todo}>[Jobs, freelance, exhibitions …]</span>
        </p>

        <h2 className={styles.h2}>Skills and software</h2>
        <p className={styles.text}>
          <span className={styles.todo}>[e.g. After Effects, Photoshop, Illustrator, Figma, printmaking … AI tools if you want to list them]</span>
        </p>

        <Link href="/contact" className={styles.cta}>
          Get in touch →
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
