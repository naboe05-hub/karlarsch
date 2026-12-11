"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./chromolumePlayer.module.css";

// The Chromolume animation, nothing around it but a thin status line, like
// the readout on one of its TV screens: the four states light up as the
// machine goes through them. Click a state to jump there, click the video
// to pause. No sound. It only plays while on screen, and never by itself
// for people who asked for less motion.

export type Chapter = { label: string; time: number };

export default function ChromolumePlayer({
  src,
  poster,
  chapters,
  description,
}: {
  src: string;
  poster: string;
  chapters: Chapter[];
  description: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(25);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) el.play().catch(() => {});
        if (!entry.isIntersecting) el.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = chapters.reduce((current, c, i) => (time >= c.time ? i : current), 0);

  function jumpTo(i: number) {
    const el = video.current;
    if (!el) return;
    el.currentTime = chapters[i].time;
    userPaused.current = false;
    el.play().catch(() => {});
  }

  function togglePlay() {
    const el = video.current;
    if (!el) return;
    userPaused.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <figure className={styles.player}>
      <video
        ref={video}
        className={styles.video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-describedby="chromolume-description"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 25)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
      />
      <figcaption id="chromolume-description" className={styles.description}>
        {description}
      </figcaption>

      <div className={styles.readout}>
        <button type="button" className={styles.play} onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
          {playing ? "❚❚" : "▶"}
        </button>
        <ol className={styles.states}>
          {chapters.map((c, i) => {
            const end = chapters[i + 1]?.time ?? duration;
            const fill = active === i ? (time - c.time) / (end - c.time) : active > i ? 1 : 0;
            return (
              <li key={c.label}>
                <button type="button" className={styles.state} onClick={() => jumpTo(i)} aria-current={active === i ? "step" : undefined}>
                  <span className={styles.track} aria-hidden="true">
                    <span style={{ transform: `scaleX(${Math.max(0, Math.min(1, fill))})` }} />
                  </span>
                  {c.label}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
