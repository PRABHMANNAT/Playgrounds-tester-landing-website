import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../../validation.module.css";
import { services } from "../../tech-solutions/content";
import { studies, studyOrigin } from "../studies";
import { Flow } from "../Flow";
import { Screen } from "../Screen";
import styles from "../studies.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => studies.map(({ slug }) => ({ slug }));

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  const study = studies.find(item => item.slug === slug);
  if (!study) notFound();
  return study;
}

export async function generateMetadata({ params }: Props) {
  const study = await getStudy(params);
  return pageMetadata(`${study.name} — ${study.title}`, study.summary, `${studyOrigin}/${study.slug}`);
}

export default async function StudyPage({ params }: Props) {
  const study = await getStudy(params);
  const next = studies[(studies.indexOf(study) + 1) % studies.length];
  const service = services.find(item => item.study === study.slug) ??
    services.find(item => item.slug === ({
      "Field service": "applications", "Creative tools": "applications", Commerce: "retail",
      Operations: "integrations", "Web platforms": "websites", CRM: "integrations",
    })[study.category]);
  const sections = [
    ["challenge", "The challenge", study.challenge],
    ["architecture", "System design", study.design],
    ["delivery", "Delivery & handover", study.delivery],
    ["testing", "The launch test", study.check],
  ];

  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <article className={styles.article}>
        <Link className={styles.back} href="/case-studies"><ArrowLeft size={17} aria-hidden="true" /> All case studies</Link>
        <header className={styles.intro}>
          <div className={styles.meta}>{study.name} <i /> {study.category} <i /> {study.location}</div>
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <small>Illustrated case study · Reconstructed interface and delivery plan</small>
        </header>
        <Screen item={study} sizes="100vw" featured full />
        <div className={styles.body}>
          <nav aria-label="In this study">
            {sections.map(([id, title]) => <Link key={id} href={`#${id}`}>{title}</Link>)}
            {service && <Link href={`/services/${service.slug}`}>{service.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </nav>
          <div>
            {sections.map(([id, title, text]) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                <p>{text}</p>
                {id === "architecture" && <Flow study={study} />}
              </section>
            ))}
            <Link className={styles.action} href="/contact?topic=project">Discuss a similar project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <Link className={styles.next} href={`/case-studies/${next.slug}`}>
          <Screen item={next} sizes="220px" />
          <div>
            <span className={styles.meta}>Next case study <i /> {next.name}</span>
            <h2>{next.title}</h2>
          </div>
          <ArrowRight aria-hidden="true" />
        </Link>
      </article>
    </main>
  );
}
