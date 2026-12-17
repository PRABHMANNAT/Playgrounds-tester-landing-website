import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { studies } from "../../case-studies/studies";
import { Screen } from "../../case-studies/Screen";
import folio from "../../case-studies/studies.module.css";
import { services } from "../../tech-solutions/content";
import home from "../../validation.module.css";
import studio from "../../tech-solutions/studio.module.css";
import styles from "../../tech-solutions/pages.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  return pageMetadata(service.title, service.summary, `https://tech.tryplayground.net/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const study = studies.find(item => item.slug === service.study);
  if (!study) throw new Error(`Missing case study for ${service.slug}`);
  return (
    <main id="main" className={`${home.page} ${styles.page} ${folio.type}`}>
      <header className={`${styles.detail} ${studio[service.tone]}`}>
        <div>
          <Link className={styles.inline} href="/services"><ArrowLeft size={16} aria-hidden="true" /> All services</Link>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
          <Link className={home.primary} href={`/contact?topic=project&service=${service.slug}`}>Discuss this service <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <Image src={`/tech-solutions/service-${service.art}.webp`} alt="" width={360} height={360} loading="eager" />
      </header>
      <ol className={styles.steps} aria-label="Service scope">
        {service.scope.map(([title, description], index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h2>{title}</h2>
            <div><p>{description}</p></div>
          </li>
        ))}
      </ol>
      <section className={styles.example}>
        <div>
          <h2>{service.exampleTitle}</h2>
          <p>{service.example}</p>
          <Link className={styles.inline} href={`/case-studies/${study.slug}`}>Read the {study.name} case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <Screen item={study} sizes="(max-width: 760px) 90vw, 552px" />
      </section>
      <div className={styles.columns}>
        <section>
          <h2>What we test before launch</h2>
          <p>{service.checks}</p>
        </section>
        <section>
          <h2>What you take away</h2>
          <p>{service.handover}</p>
        </section>
      </div>
      <section className={styles.close}>
        <div><h2>What to bring to a call</h2><p>{service.bring}</p></div>
        <Link className={home.primary} href="/schedule-project">Request a call <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
