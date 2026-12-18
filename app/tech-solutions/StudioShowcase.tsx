"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import folio from "../case-studies/studies.module.css";
import { useEffect, useRef, useState } from "react";
import { resetTilt, tilt } from "@/components/pointerTilt";
import { useAutoplay } from "../useAutoplay";
import ServiceSketch, { type CapabilityMarkName } from "./ServiceSketch";
import styles from "./showcase.module.css";

const media = "/tech-solutions/webstell/";
const serviceTiming = [6500, 6500, 6500, 6500, 6500, 6500] as const;
type ServicePreview = { id: string; slug: string; label: string; mark: CapabilityMarkName };

const previews = [
  { title: "Websites & E-commerce", target: "project", file: "service-website-design-reel" },
  { title: "Custom Software & SaaS", target: "new-product", file: "service-software-automation" },
  { title: "AI Chatbots & Automation", target: "project", file: "service-chatbot" },
  { title: "Portfolios & Branding", target: "project", file: "service-brand-uiux" },
  { title: "SEO & Growth", target: "project", file: "service-ecommerce" },
  { title: "Mobile Apps", target: "project", file: "service-mobile-apps" },
];

export function CapabilityGrid({ items }: { items: ServicePreview[] }) {
  return (
    <section id="services" className={folio.selection} aria-labelledby="capability-title">
      <header className={styles.capabilityHeading}>
        <h2 id="capability-title">What can we build for you?</h2>
        <Link className={folio.more} href="/services">View all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </header>
      <ul className={styles.capabilityGrid}>
        {items.map(({ id, slug, label, mark }) => (
          <li key={slug} id={id} onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
            <Link href={`/services/${slug}`}><ServiceSketch name={mark} /><span>{label}</span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Cool Animation of Softwares: preserved for reuse; intentionally not mounted on the page.
export function ServiceGallery() {
  const [focusWithin, setFocusWithin] = useState(false);
  const { root, resting, reducedMotion, toggle, paused, stage } = useAutoplay(serviceTiming, focusWithin);
  const [offset, setOffset] = useState(0);
  const swipe = useRef<number | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const count = previews.length;
  const active = (stage + offset) % count;
  const current = previews[active];
  const move = (direction: number) => setOffset(value => (value + direction + count) % count);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (resting) element.pause();
    else void element.play().catch(() => undefined);
  }, [resting, current.file]);

  return (
    <section id="service-previews" className={styles.gallery} aria-labelledby="service-preview-title"
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false); }}
    >
      <h2 id="service-preview-title">See what we can build.</h2>
      <div ref={root} className={styles.stage} data-service-stage={active} data-resting={resting}>
        {[-2, -1, 1, 2].map(offset => {
          const preview = previews[(active + offset + count) % count];
          return (
            <div key={offset} className={styles.peek} data-offset={offset} aria-hidden="true">
              <Image src={media + preview.file + ".webp"} alt="" fill sizes="(max-width: 700px) 35vw, 300px" />
            </div>
          );
        })}
        <article
          key={current.file}
          className={styles.serviceCard}
          onPointerDown={event => { if (event.pointerType === "touch") swipe.current = event.clientX; }}
          onPointerUp={event => {
            if (swipe.current !== null && Math.abs(event.clientX - swipe.current) > 36) move(event.clientX < swipe.current ? 1 : -1);
            swipe.current = null;
          }}
          onPointerCancel={() => { swipe.current = null; }}
        >
          <div className={styles.cardMedia}>
            <video ref={video} key={current.file} aria-label={`${current.title} preview`} muted playsInline loop preload="none" poster={media + current.file + ".webp"} src={reducedMotion ? undefined : media + current.file + ".web.mp4"} />
          </div>
          <footer><h3 aria-live={paused || reducedMotion ? "polite" : "off"}>{current.title}</h3><a href={`#${current.target}`}>Explore service <ArrowRight aria-hidden="true" size={16} /></a></footer>
        </article>
      </div>
      <div className={styles.keyboardControls}>
        <button type="button" aria-label="Previous service" onClick={() => move(-1)}>Previous service</button>
        {!reducedMotion && <button type="button" onClick={toggle}>{paused ? "Play service animation" : "Pause service animation"}</button>}
        <button type="button" aria-label="Next service" onClick={() => move(1)}>Next service</button>
      </div>
    </section>
  );
}
