import Link from "next/link";
import { ArrowUpRight, ArrowDown, MousePointerClick, FolderOpen, Cable } from "lucide-react";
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
            <h1>Software for <span>Every Market,</span> <span>at Every Scale.</span></h1>
            <div className={styles.actions}>
              <Link className={styles.action} href="/contact">Start a project <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <a href="#all-projects">Explore our work <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <Movement />
        </header>
        <StudyGrid items={previews} />
        <section className={styles.capabilities}>
          <div>
            <h2>Customer experiences &amp; business tools</h2>
            <p>A product is more than its interface. These projects bring customer experiences, day-to-day operations and business tools into the same brief.</p>
            <Link href="/services">Explore our capabilities <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul>
            {[
              { icon: MousePointerClick, title: "Websites & mobile apps", text: "Websites, ordering flows and mobile apps for the people using the product." },
              { icon: FolderOpen, title: "Operational portals & workflows", text: "Portals and workflows for review, fulfilment, finance and reporting." },
              { icon: Cable, title: "Business platform integrations", text: "Payments, accounting, learning platforms and business tools connected to the product." },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={46} strokeWidth={1.4} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
