"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import styles from "./cardPile.module.css";

// The four invitation cards, lying on the page the way they lie in the Figma
// case study. You can pick one up (it comes to the top), drag it around, or
// throw all four down again. Without JavaScript they simply lie still.
//
// Keyboard: Tab to a card, Enter/Space brings it to the top,
// arrow keys slide it around. "Throw them again" re-scatters the pile.

export type PileCard = {
  name: string;
  src: StaticImageData;
  alt: string;
  // where it lies: centre in % of the stage, width in % of the stage, turn in degrees
  x: number;
  y: number;
  w: number;
  r: number;
};

type Placed = PileCard & { z: number };

const DRAG_THRESHOLD = 4; // px a pointer has to move before a click becomes a drag
const KEY_STEP = 2; // % a card moves per arrow key press

export default function CardPile({ cards, label }: { cards: PileCard[]; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>(() => cards.map((c, i) => ({ ...c, z: i + 1 })));
  const [thrown, setThrown] = useState(0); // counts throws, so the animation restarts
  const [status, setStatus] = useState("");
  const drag = useRef<{ index: number; startX: number; startY: number; cardX: number; cardY: number; moved: boolean } | null>(null);

  const topZ = () => Math.max(...placed.map((c) => c.z));

  function bringToTop(index: number) {
    setPlaced((prev) => {
      const z = Math.max(...prev.map((c) => c.z)) + 1;
      return prev.map((c, i) => (i === index ? { ...c, z } : c));
    });
    setStatus(`${cards[index].name} card on top`);
  }

  function moveBy(index: number, dx: number, dy: number) {
    setPlaced((prev) =>
      prev.map((c, i) =>
        i === index ? { ...c, x: clamp(c.x + dx, 8, 92), y: clamp(c.y + dy, 10, 90), z: Math.max(...prev.map((p) => p.z)) + 1 } : c,
      ),
    );
  }

  // Throw all four down again: new spots and turns, same cards, nothing cropped.
  function throwAgain() {
    setPlaced((prev) => {
      const order = [...prev.keys()].sort(() => Math.random() - 0.5);
      return prev.map((c, i) => {
        const slot = order.indexOf(i);
        return {
          ...c,
          x: 18 + slot * 21 + (Math.random() - 0.5) * 8,
          y: 40 + (Math.random() - 0.5) * 30,
          r: (Math.random() - 0.5) * 22,
          z: slot + 1,
        };
      });
    });
    setThrown((t) => t + 1);
    setStatus("Cards thrown down again");
  }

  function onPointerDown(e: React.PointerEvent, index: number) {
    if (e.button !== 0) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "true"; // CSS turns off the slide-in animation while dragging
    drag.current = { index, startX: e.clientX, startY: e.clientY, cardX: placed[index].x, cardY: placed[index].y, moved: false };
    if (placed[index].z !== topZ()) bringToTop(index);
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    const box = stage.current?.getBoundingClientRect();
    if (!d || !box) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    d.moved = true;
    setPlaced((prev) =>
      prev.map((c, i) =>
        i === d.index ? { ...c, x: clamp(d.cardX + (dx / box.width) * 100, 5, 95), y: clamp(d.cardY + (dy / box.height) * 100, 5, 95) } : c,
      ),
    );
  }

  function onPointerUp(e: React.PointerEvent) {
    delete (e.currentTarget as HTMLElement).dataset.dragging;
    drag.current = null;
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    if (moves[e.key]) {
      e.preventDefault();
      moveBy(index, ...moves[e.key]);
    }
  }

  return (
    <div className={styles.wrap}>
      <div ref={stage} className={styles.stage} role="group" aria-label={label} data-protect>
        {placed.map((card, i) => (
          <button
            key={i}
            type="button"
            className={styles.card}
            data-thrown={thrown > 0 ? thrown % 2 : undefined}
            style={
              {
                "--x": `${card.x}%`,
                "--y": `${card.y}%`,
                "--w": `${card.w}%`,
                "--r": `${card.r}deg`,
                zIndex: card.z,
              } as React.CSSProperties
            }
            aria-label={`${card.name} card. Press Enter to put it on top, arrow keys to move it.`}
            onClick={(e) => {
              // Mouse and touch already brought the card up on pointer-down.
              // e.detail is 0 when the "click" came from Enter or Space.
              if (e.detail === 0) bringToTop(i);
            }}
            onPointerDown={(e) => onPointerDown(e, i)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <Image src={card.src} alt={card.alt} sizes="(max-width: 760px) 50vw, 600px" priority draggable={false} />
          </button>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.button} onClick={throwAgain}>
          Throw them again
        </button>
        <span className={styles.hint}>Pick a card up, drag it around.</span>
        <span className={styles.status} role="status">
          {status}
        </span>
      </div>
    </div>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
