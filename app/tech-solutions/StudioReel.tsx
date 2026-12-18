"use client";

import { useEffect, useRef } from "react";
import { Mark } from "@/components/ui/Primitives";
import styles from "./features.module.css";

export function StudioReel() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const film = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function sync() {
      if (document.hidden || !inView || motion.matches) film.pause();
      else film.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(film);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section className={styles.reel} aria-labelledby="reel-title">
      <div className={styles.pin}>
        <div className={styles.frame}>
          <video ref={video} aria-hidden="true" muted loop playsInline preload="none"
            poster="/tech-solutions/webstell/services-hero.webp" src="/tech-solutions/webstell/services-hero.web.mp4" />
          <h2 id="reel-title">
            <Mark />
            Made By Playground Tech
          </h2>
        </div>
      </div>
    </section>
  );
}
