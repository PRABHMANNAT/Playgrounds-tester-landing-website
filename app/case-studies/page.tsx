import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../validation.module.css";
import { previews, studyOrigin } from "./studies";
import { Screen } from "./Screen";
import StudyGrid from "./StudyGrid";
import styles from "./studies.module.css";

export const metadata = pageMetadata(
  "Case studies",
  "Explore illustrated software projects, from quoting on site to a café’s first order. See the screens, system design and delivery plan for each one.",
  studyOrigin,
);

export default function CaseStudies() {
  const [featured] = previews;
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <div className={styles.wrap}>
        <header className={styles.masthead}>
          <h1>Case studies</h1>
          <p>A closer look at how we design software, illustrated with the screens, decisions and launch plans behind each project.</p>
        </header>
        <Link className={styles.feature} href={`/case-studies/${featured.slug}`}>
          <Screen item={featured} sizes="(max-width: 860px) 94vw, 680px" featured />
          <div className={styles.featureCopy}>
            <span className={styles.label}><Asterisk size={23} aria-hidden="true" /> Featured study <i /> {featured.name}</span>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <span className={styles.action}>Read case study <ArrowUpRight size={17} aria-hidden="true" /></span>
          </div>
        </Link>
        <StudyGrid items={previews} />
      </div>
    </main>
  );
}
