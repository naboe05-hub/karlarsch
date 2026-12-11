import Link from "next/link";
import styles from "./siteFooter.module.css";

// A quiet footer: an optional "next" link (the other case study) and the copyright.
export default function SiteFooter({ next, tone = "light" }: { next?: { href: string; label: string }; tone?: "light" | "dark" }) {
  return (
    <footer className={styles.footer} data-tone={tone}>
      {next && (
        <Link href={next.href} className={styles.next}>
          Next: {next.label} →
        </Link>
      )}
      <span className={styles.copy}>© 2026 Noah Boeck</span>
    </footer>
  );
}
