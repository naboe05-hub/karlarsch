"use client";

import { useState } from "react";
import styles from "@/components/design/simplePage.module.css";

// A demo form: the site has no server to send email from, so this does NOT
// send anything. It says so clearly, before and after you press the button.
export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <p className={styles.notice}>Demo form: this form doesn’t send messages yet. Please use the email link above.</p>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required />
      </div>
      <button type="submit" className={styles.submit}>
        Send
      </button>
      <p role="status" className={sent ? styles.notice : undefined}>
        {sent && (
          <>
            Thanks! This is a demo form, so nothing was sent. Please write to <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
