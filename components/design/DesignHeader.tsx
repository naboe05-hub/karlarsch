import Link from "next/link";
import BackToTable from "@/app/gallery/BackToTable";
import styles from "@/app/gallery/gallery.module.css";

// The same header as every other pile on the table:
// "← Back to the table" on the left, where you are on the right.
// Inside a case study, the right side links back to the Design Work pile.
export default function DesignHeader({ inProject = false }: { inProject?: boolean }) {
  return (
    <header className={`${styles.header} ${styles.designHeader}`}>
      <BackToTable />
      {inProject ? (
        <Link href="/gallery/design-work" className={styles.crumb}>
          Design Work
        </Link>
      ) : (
        <span>Design Work · 2026</span>
      )}
    </header>
  );
}
