"use client";

import { useEffect, useRef } from "react";

// Dims the whole page when the element with id `targetId` comes up, like the
// house lights going down before the show. It stays dark below that point,
// and comes back up when you scroll back above it. The page's CSS decides
// what "dark" looks like via [data-lights="down"].
export default function HouseLights({ targetId, className, children }: { targetId: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = ref.current;
    const target = document.getElementById(targetId);
    if (!page || !target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const down = target.getBoundingClientRect().top < window.innerHeight * 0.6;
      page.dataset.lights = down ? "down" : "up";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetId]);

  return (
    <div ref={ref} className={className} data-lights="up">
      {children}
    </div>
  );
}
