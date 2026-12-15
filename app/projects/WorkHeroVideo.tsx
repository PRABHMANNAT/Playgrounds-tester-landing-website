"use client";

import { useEffect, useRef } from "react";
import { useAutoplay } from "../useAutoplay";

const media = "/tech-solutions/webstell/work";
const timing = [0] as const;
const introDuration = 4.25;

export default function WorkHeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const { root, resting, reducedMotion } = useAutoplay(timing);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (resting || element.currentTime >= introDuration) element.pause();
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
        preload="none"
        aria-hidden="true"
        ref={video}
        onTimeUpdate={({ currentTarget }) => {
          if (currentTarget.currentTime >= introDuration) currentTarget.pause();
        }}
      />
    </div>
  );
}
