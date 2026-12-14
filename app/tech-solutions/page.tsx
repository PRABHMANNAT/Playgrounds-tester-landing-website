import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/editorial/ContactForm";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../validation.module.css";
import { BillingWorkflow } from "./BillingWorkflow";
import styles from "./studio.module.css";

export const metadata = pageMetadata(
  "Enterprise Software Solutions",
  "Custom software for supplier invoicing, billing, approvals and reconciliation, plus portals, integrations and workflow automation.",
  "/tech-solutions",
);

const services = [
  {
    title: "Portals and internal tools",
    tone: "blue",
    art: "launch",
    description: "Build staff dashboards, web and mobile apps, and self-service portals for customers or suppliers.",
  },
  {
    title: "Integrations and reporting",
    tone: "peach",
    art: "design",
    description: "Connect accounting, procurement and operational systems so teams can report from the same records.",
  },
  {
    title: "Modernise existing software",
    tone: "green",
    art: "takeover",
    description: "Replace spreadsheet workflows or move off legacy software. Validate migrated records and roll out changes in stages.",
  },
  {
    title: "Workflow automation",
    tone: "yellow",
    art: "automation",
    description: "Automate routing, reminders and repeat tasks. Keep decisions that need judgement with the people responsible for them.",
  },
] as const;

export default function TechSolutions() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="tech-title">
        <div className={styles.heroArt} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <h1 id="tech-title">Custom software for complex operations</h1>
          <p className={styles.lead}>We build enterprise software for finance and operations teams. Bring supplier invoicing, approvals and reporting into a workflow that fits the systems you already use.</p>
          <div className={styles.actions}>
            <a className={home.primary} href="#project">Discuss your workflow <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className={home.secondary} href="#billing">Explore billing software</a>
          </div>
        </div>
      </section>

      <BillingWorkflow />

      <section className={styles.services} id="services" aria-labelledby="services-title">
        <div className={styles.sectionIntro}>
          <h2 id="services-title">What else we build</h2>
        </div>
        <div className={styles.serviceGrid}>
          {services.map(({ title, tone, art, description }) => (
            <article key={title} className={`${styles.service} ${styles[tone]}`}>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <Image className={styles.serviceArt} src={`/tech-solutions/service-${art}.webp`} alt="" width={280} height={280} sizes="(max-width: 480px) 60px, (max-width: 950px) 78px, 120px" />
            </article>
          ))}
        </div>
      </section>

      <section className={styles.contact} id="project" aria-labelledby="project-title">
        <div className={styles.contactCopy}>
          <h2 id="project-title">Talk through your project</h2>
          <p>Tell us which workflow needs to change and what systems it touches. We’ll work through scope, access controls, integrations and rollout with your team.</p>
          <a className={styles.darkButton} href="/schedule-project">Book a discovery call <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className={styles.formCard}>
          <ContactForm initialTopic="project" initialMessage="" projectStyle />
        </div>
      </section>
    </main>
  );
}
