"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./cardCarousel.module.css";

// The four invitation cards flying around in a slow 3D ring.
// - It turns by itself while it's on screen (not for "reduce motion").
// - Drag or swipe sideways to spin it; let go and it keeps a bit of momentum.
// - With the keyboard: Tab to it, ← → bring the next card to the front.
// The ring has eight places, so each card goes round twice. Only the printed
// fronts exist, so a card turned away simply isn't drawn.

export type CarouselCard = { name: string; src: StaticImageData; alt: string };

const AUTO_SPEED = 9; // degrees per second when turning by itself
const DRAG_FACTOR = 0.35; // degrees per pixel dragged
const FRICTION = 0.94; // how quickly a flick slows down (per frame)

const LAPS = 2; // each card appears this many times around the ring

export default function CardCarousel({ cards, label }: { cards: CarouselCard[]; label: string }) {
  const slots = Array.from({ length: cards.length * LAPS }, (_, i) => cards[i % cards.length]);
  const step = 360 / slots.length;
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0); // current turn of the ring in degrees
  const velocity = useRef(0); // momentum after a flick
  const target = useRef<number | null>(null); // where an arrow press is heading
  const drag = useRef<{ x: number; last: number; t: number } | null>(null);
  const visible = useRef(false);
  const hovering = useRef(false);
  const [front, setFront] = useState(0); // which of the four faces you (for screen readers)

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting));
    observer.observe(el);

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible.current && !drag.current) {
        if (target.current !== null) {
          // glide to the card that was asked for
          const diff = target.current - angle.current;
          angle.current += reduce ? diff : diff * Math.min(1, dt * 7);
          if (Math.abs(diff) < 0.1) {
            angle.current = target.current;
            target.current = null;
          }
        } else if (Math.abs(velocity.current) > 0.05) {
          angle.current += velocity.current;
          velocity.current *= FRICTION;
        } else if (!reduce && !hovering.current) {
          angle.current -= AUTO_SPEED * dt;
        }
      }
      el.style.setProperty("--turn", `${angle.current}deg`);
      const facing = (((Math.round(-angle.current / step) % cards.length) + cards.length) % cards.length); // which of the 4
      setFront((f) => (f === facing ? f : facing));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [cards.length, step]);

  function go(direction: 1 | -1) {
    velocity.current = 0;
    const from = target.current ?? angle.current;
    target.current = Math.round(from / step) * step - direction * step;
  }

  function onPointerDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, last: e.clientX, t: performance.now() };
    velocity.current = 0;
    target.current = null;
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.last;
    angle.current += dx * DRAG_FACTOR;
    velocity.current = dx * DRAG_FACTOR; // remembered for the flick
    d.last = e.clientX;
  }

  function onPointerUp() {
    drag.current = null;
  }

  return (
    <div
      className={styles.wrap}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        data-protect
      >
        <div ref={ring} className={styles.ring} style={{ "--count": slots.length } as React.CSSProperties}>
          {slots.map((card, i) => (
            <figure
              key={i}
              className={styles.card}
              data-landscape={card.src.width > card.src.height}
              style={{ "--i": i } as React.CSSProperties}
              aria-hidden={i !== front}
              data-copy={i >= cards.length || undefined}
            >
              <Image
                src={card.src}
                alt={i < cards.length ? card.alt : ""}
                sizes="(max-width: 760px) 70vw, 720px"
                priority={i < cards.length}
                draggable={false}
              />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
