import Link from "next/link";
import styles from "@/app/gallery/gallery.module.css";

// Header for About and Contact, in the gallery's style:
// "← Karl Arsch" back home on the left, the page name on the right.
export default function SiteNav({ title }: { title: string }) {
  return (
    <header className={`${styles.header} ${styles.designHeader}`}>
      <Link href="/" className={styles.home}>
        ← Karl Arsch
      </Link>
      <span>{title}</span>
    </header>
  );
}
