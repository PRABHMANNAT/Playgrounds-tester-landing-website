import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { services } from "../tech-solutions/content";
import { previews } from "../case-studies/studies";
import { Screen } from "../case-studies/Screen";
import home from "../validation.module.css";
import folio from "../case-studies/studies.module.css";
import styles from "../tech-solutions/pages.module.css";

export const metadata = pageMetadata(
  "Software services",
  "Custom applications, websites, software modernisation, integrations and retail systems from Playground.",
  "https://tech.tryplayground.net/services",
);

export default function ServicesPage() {
  return (
    <main id="main" className={`${home.page} ${styles.page} ${folio.type}`}>
      <header className={`${styles.banner} ${styles.lake}`}>
        <h1>Software services</h1>
        <p>Start with a job your team does every day. See what we build, how we test it and what you’ll have when we hand it over.</p>
      </header>
      <div className={styles.catalog}>
        {services.map((service, index) => {
          const project = previews.find(item => item.slug === service.study);
          return (
            <section key={service.slug} className={styles.service}>
              <div>
                <span className={styles.number}>0{index + 1} / 05</span>
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <ul className={styles.highlights}>
                  {service.scope.map(([title]) => <li key={title}>{title}</li>)}
                </ul>
                <Link href={`/services/${service.slug}`} aria-label={`Explore service — ${service.title}`} className={styles.inline}>
                  Explore service <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              {project && (
                <Link href={`/case-studies/${project.slug}`} className={styles.related}>
                  <Screen item={project} sizes="(max-width: 760px) 92vw, 560px" />
                  <span>Illustrated case study <strong>{project.name} <ArrowUpRight size={16} aria-hidden="true" /></strong></span>
                </Link>
              )}
            </section>
          );
        })}
      </div>
      <nav className={styles.actions} aria-label="Project planning">
        <Link className={home.primary} href="/contact">Contact the team <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <Link className={styles.inline} href="/how-we-work">How we work</Link>
      </nav>
    </main>
  );
}
