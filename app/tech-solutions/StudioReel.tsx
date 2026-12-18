"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/ui/Primitives";
import { Pause, Play } from "lucide-react";
import styles from "./features.module.css";

export function StudioReel() {
  const video = useRef<HTMLVideoElement>(null);
  const automatic = useRef(false);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const film = video.current!;
    automatic.current = film.paused;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  }

  useEffect(() => {
    const film = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    automatic.current = !motion.matches;
    let inView = false;
    function sync() {
      if (document.hidden || !inView) film.pause();
      else if (automatic.current) film.play().catch(() => {});
    }
    function preference() {
      automatic.current = !motion.matches;
      if (!automatic.current) film.pause();
      else sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(film);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference);
    };
  }, []);

  return (
    <section className={styles.reel} aria-labelledby="reel-title">
      <div className={styles.pin}>
        <div className={styles.frame}>
          <video ref={video} aria-hidden="true" muted loop playsInline preload="none"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            poster="/tech-solutions/webstell/services-hero.webp" src="/tech-solutions/webstell/services-hero.web.mp4" />
          <h2 id="reel-title">
            <Mark />
            Made By Playground Tech
          </h2>
          <button type="button" onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </div>
      </div>
    </section>
  );
}
