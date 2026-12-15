"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { useAutoplay } from "../useAutoplay";

const media = "/tech-solutions/webstell/work";
const timing = [0] as const;

export default function WorkHeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const { root, resting, reducedMotion, paused, toggle } = useAutoplay(timing);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (resting) element.pause();
    else void element.play().catch(() => undefined);
  }, [resting]);

  return (
    <div ref={root} className="work-hero-media">
      <video
        className="projects-hero-video"
        src={reducedMotion ? undefined : `${media}/projects-hero.web.mp4`}
        poster={`${media}/projects-hero.webp`}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        ref={video}
      />
      {!reducedMotion && (
        <button
          type="button"
          className="work-video-toggle"
          aria-label={paused ? "Play background video" : "Pause background video"}
          onClick={toggle}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
