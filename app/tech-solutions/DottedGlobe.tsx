"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import land from "../about/land.json";
import styles from "./features.module.css";

// Sample the Natural Earth land mask in equal-area latitude bands.
function landPoints() {
  const mask = document.createElement("canvas");
  mask.width = 1800;
  mask.height = 900;
  const ctx = mask.getContext("2d")!;
  ctx.fill(new Path2D(land.join("")), "evenodd");
  const pixels = ctx.getImageData(0, 0, 1800, 900).data;
  const points = [];
  for (let row = 1; row < 160; row++) {
    const latitude = Math.PI * (0.5 - row / 160);
    const radius = Math.cos(latitude);
    const columns = Math.round(320 * radius);
    for (let column = 0; column < columns; column++) {
      const x = Math.floor(1800 * column / columns);
      if (!pixels[4 * (1800 * Math.floor(900 * row / 160) + x) + 3]) continue;
      const angle = 2 * Math.PI * (column / columns - 0.5);
      points.push([radius * Math.sin(angle), Math.sin(latitude), radius * Math.cos(angle)]);
    }
  }
  return points;
}

export function DottedGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<number | null>(null);
  const turn = useRef(-1.4);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const points = landPoints();
    let visible = false;
    let request = 0;
    let last = 0;

    function paint() {
      const cos = Math.cos(turn.current), sin = Math.sin(turn.current);
      ctx.clearRect(0, 0, 1600, 704);
      ctx.fillStyle = "#365cce";
      ctx.beginPath();
      for (const [x, y, z] of points) {
        const depth = z * cos - x * sin;
        if (depth * 0.94 + y * 0.34 < 0) continue;
        const top = 800 - 793 * (y * 0.94 - depth * 0.34);
        if (top > 710) continue;
        const left = 800 + 793 * (x * cos + z * sin);
        ctx.moveTo(left + 4, top);
        ctx.arc(left, top, 4, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    function tick(now: number) {
      if (now - last >= 33) {
        if (drag.current === null) turn.current += Math.min(60, now - last) * 0.00014;
        paint();
        last = now;
      }
      request = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(request);
      if (!visible || document.hidden) return;
      paint();
      if (!paused && !motion.matches) request = requestAnimationFrame(tick);
    }
    function move(event: PointerEvent) {
      if (drag.current === null) return;
      turn.current += (event.clientX - drag.current) * 3 / surface.clientWidth;
      drag.current = event.clientX;
      paint();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(surface);
    surface.addEventListener("pointermove", move);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      surface.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [paused]);

  return (
    <div className={styles.earth}>
      <canvas aria-hidden="true" ref={canvas} width={1600} height={704}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = event.clientX;
        }}
        onLostPointerCapture={() => { drag.current = null; }} />
      <button type="button" aria-label={paused ? "Start globe rotation" : "Pause globe rotation"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
