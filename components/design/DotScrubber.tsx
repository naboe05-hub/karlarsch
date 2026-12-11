"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import styles from "./dotScrubber.module.css";

// Four frames from Dot's stage animation, with a small slider underneath to
// draw her in. Printed, the four frames sit side by side.
export default function DotScrubber({ frames, alts }: { frames: StaticImageData[]; alts: string[] }) {
  const [frame, setFrame] = useState(frames.length - 1);

  return (
    <div className={styles.wrap}>
      <div className={styles.frames} data-protect>
        {frames.map((src, i) => (
          <Image key={i} src={src} alt={alts[i]} className={styles.frame} data-current={i === frame} sizes="(max-width: 760px) 90vw, 400px" />
        ))}
      </div>
      <input
        type="range"
        className={styles.slider}
        min={0}
        max={frames.length - 1}
        step={1}
        value={frame}
        onChange={(e) => setFrame(Number(e.target.value))}
        aria-label="Draw Dot in, frame by frame"
        aria-valuetext={`Frame ${frame + 1} of ${frames.length}`}
      />
    </div>
  );
}
