import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../validation.module.css";
import { previews, studyOrigin } from "./studies";
import Movement from "./Movement";
import StudyGrid from "./StudyGrid";
import styles from "./studies.module.css";

export const metadata = pageMetadata(
  "Case studies",
  "Explore illustrated software projects, from quoting on site to a café’s first order. See the screens, system design and delivery plan for each one.",
  studyOrigin,
);

export default function CaseStudies() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <div className={styles.wrap}>
        <header className={styles.clockHero}>
          <div>
            <span className={styles.label}>Case studies</span>
            <h1>Software for Every Market, at Every Scale.</h1>
            <div className={styles.actions}>
              <Link className={styles.action} href="/contact">Start a project <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <a href="#all-projects">Explore our work <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <Movement />
        </header>
        <StudyGrid items={previews} />
      </div>
    </main>
  );
}
