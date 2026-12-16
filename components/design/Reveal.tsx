"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./reveal.module.css";

// Wrap a picture in this and it fades in and lifts a little when it scrolls
// into view. Only pictures that are still below the screen get hidden first,
// so nothing ever vanishes. Without JavaScript or with "reduce motion",
// everything is simply visible.
export default function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"shown" | "waiting" | "in">("shown");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          const below = entry.boundingClientRect.top > (entry.rootBounds?.bottom ?? window.innerHeight);
          if (!below) return observer.disconnect();
          setState("waiting");
          return;
        }
        if (entry.isIntersecting) {
          setState("in");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${styles.reveal} ${className ?? ""}`} data-state={state} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
