"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./scanReveal.module.css";

// The scanner moment. When the scan scrolls into view, a scanner light runs
// down over it once and leaves the real scan behind, like it came out of
// the machine next to the cutting table.
//
// The picture underneath is always the actual scan, untouched. Without
// JavaScript, with "reduce motion" switched on, or when printing, the scan is
// simply there.

type Phase = "done" | "waiting" | "scanning";

export default function ScanReveal({ src, alt }: { src: StaticImageData; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  // Starts as "done" so the server-rendered page (and no-JS visitors) show the scan.
  const [phase, setPhase] = useState<Phase>("done");

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          // Only hide the scan if it's still below the screen, so nobody sees it vanish.
          const below = entry.boundingClientRect.top > (entry.rootBounds?.bottom ?? window.innerHeight);
          if (!below) {
            observer.disconnect();
            return;
          }
          setPhase("waiting");
          return;
        }
        if (entry.isIntersecting) {
          setPhase("scanning");
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.wrap}>
      <div
        ref={box}
        className={styles.bed}
        data-phase={phase}
        onAnimationEnd={(e) => {
          if (e.animationName.includes("reveal")) setPhase("done");
        }}
        data-protect
      >
        <div className={styles.scan}>
          <Image src={src} alt={alt} sizes="(max-width: 760px) 100vw, 900px" />
        </div>
        <div className={styles.light} aria-hidden="true" />
      </div>
    </div>
  );
}
