import Link from 'next/link';
import ChromeHead from '@/components/ChromeHead';
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero}>
          <div className={styles.headWrap}>
            <ChromeHead className={styles.head} />
          </div>
          <div className={styles.words}>
            <h1 className={styles.h1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/karlarsch-wordmark.svg" alt="KARL ARSCH" width={1198} height={601} />
            </h1>
            <Link href="/gallery" className={`${styles.caps} ${styles.link} ${styles.cta}`}>
              Enter gallery →
            </Link>
          </div>
        </section>
      </main>

      <footer className={`${styles.caps} ${styles.footer}`}>
        <span>© 2026 Karl Arsch. All rights reserved.</span>
      </footer>
    </div>
  );
}
