"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useState } from "react";
import { useAutoplay } from "../useAutoplay";
import folio from "../case-studies/studies.module.css";
import styles from "./selection.module.css";

const groups = [
  [
    ["jobbit", "Jobbit", "On-site quoting"],
    ["nightjar", "Nightjar", "Photo review"],
    ["immersive-garden", "Immersive Garden", "Digital exhibition"],
  ],
  [
    ["wonder-makers", "Wonder Makers", "Furniture configurator"],
    ["malvah", "Malvah", "Mobile lookbook"],
    ["waka", "Waka", "Interactive archive"],
  ],
];
const durations = groups.map(() => 7000);

export function SelectedWork() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const { root, stage, paused, reducedMotion, select, toggle } = useAutoplay(durations, hovered || focused);

  return (
    <section id="website-showcase" className={folio.selection} aria-labelledby="work-title">
      <header>
        <h2 id="work-title">Selected work</h2>
        <Link className={folio.more} href="/projects">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </header>
      <div ref={root} className={styles.rotator}>
        <div className={styles.stack} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
          {groups.map((group, index) => (
            <div className={styles.group} inert={index !== stage} aria-hidden={index !== stage} key={group[0][0]}>
              {group.map(([slug, name, description]) => (
                <Link key={slug} href={`/case-studies/${slug}`} prefetch={false}>
                  <div className={styles.cover}>
                    <Image src={`/tech-solutions/selected/${slug}.webp`} alt="" width={960} height={640} unoptimized />
                  </div>
                  <div className={styles.caption}><h3>{name}</h3><span>{description}</span></div>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.controls}>
          {groups.map((group, index) => (
            <button type="button" key={index} aria-label={`Show ${group.map(item => item[1]).join(", ")}`}
              aria-pressed={index === stage} onClick={() => select(index)} />
          ))}
          {!reducedMotion && (
            <button type="button" onClick={toggle} aria-label={paused ? "Play selected work" : "Pause selected work"}>
              {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
