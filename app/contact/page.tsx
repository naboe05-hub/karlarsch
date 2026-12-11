import type { Metadata } from "next";
import SiteFooter from "@/components/design/SiteFooter";
import SiteNav from "@/components/design/SiteNav";
import ContactForm from "./ContactForm";
import styles from "@/components/design/simplePage.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Noah Boeck (Karl Arsch).",
};

// TODO (Noah): put your real email address here. It's used in the link and in the form's message.
const EMAIL = "you@example.com";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <SiteNav title="Contact" />
      <main className={styles.main}>
        <h1 className={styles.h1}>Contact</h1>
        <p className={styles.lead}>
          The fastest way is email:{" "}
          <a href={`mailto:${EMAIL}`}>
            <span className={styles.todo}>{EMAIL}</span>
          </a>
        </p>
        <ContactForm email={EMAIL} />
      </main>
      <SiteFooter />
    </div>
  );
}
