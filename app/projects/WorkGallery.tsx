import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import home from "../validation.module.css";
import { previews } from "../case-studies/studies";
import StudyGrid from "../case-studies/StudyGrid";
import styles from "../case-studies/studies.module.css";
import { workHeroImages } from "./work-image-assets";

export default function WorkGallery() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <header className={styles.workHero}>
        <picture>
          <source media="(max-width: 700px)" type="image/avif" srcSet={workHeroImages.mobile} sizes="100vw" />
          <source media="(max-width: 700px)" type="image/webp" srcSet={workHeroImages.mobileFallback} />
          <source type="image/avif" srcSet={workHeroImages.desktop} sizes="100vw" />
          <Image className="work-hero-image" src="/tech-solutions/webstell/work/field-at-dusk.webp"
            alt="" fill unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <div className={styles.wrap}>
          <h1>Our work</h1>
          <p>Explore the tools people use to run a café, review a photo shoot or quote for a job on site.</p>
          <Link href="#all-projects">Explore the projects <ArrowDown size={17} aria-hidden="true" /></Link>
        </div>
      </header>
      <div className={styles.wrap}><StudyGrid items={previews} gallery /></div>
    </main>
  );
}
