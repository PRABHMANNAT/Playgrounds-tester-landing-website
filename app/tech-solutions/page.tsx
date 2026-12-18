import Image from "next/image";
import Link from "next/link";
import { questions, services } from "./content";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { ContactForm } from "@/components/editorial/ContactForm";
import home from "../validation.module.css";
import { BillingWorkflow } from "./BillingWorkflow";
import { SelectedWork } from "./SelectedWork";
import { Partnering, Security, Solutions, referencePreview } from "./StudioSections";
import { StudioReel } from "./StudioReel";
import features from "./features.module.css";
import { SolutionFinder } from "./SolutionFinder";
import styles from "./studio.module.css";
import { CapabilityGrid } from "./StudioShowcase";
import folio from "../case-studies/studies.module.css";

export const metadata = pageMetadata(
  "Enterprise Software Solutions",
  "Custom software for supplier invoicing, billing, approvals and reconciliation, plus portals, integrations and workflow automation.",
  "/tech-solutions",
);

export default function TechSolutions() {
  return (
    <main id="main" className={`${home.page} ${styles.page} ${folio.type}`}>
      <section className={styles.hero} aria-labelledby="tech-title">
        <div className={styles.heroArt} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>PLAYGROUND / SOFTWARE SOLUTIONS</p>
          <h1 id="tech-title">Complex software, made human.</h1>
          <p className={styles.lead}>Complex operations, critical systems, and ambitious digital products. We build software for organisations that can’t afford failure.</p>
          {referencePreview && (
            <ul className={features.proof}>
              <li>ISO 9001 and 27001 certified</li>
              <li>100% Australian-based onshore team</li>
            </ul>
          )}
          <div className={styles.actions}>
            <Link className={home.primary} href="/contact?topic=project">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className={home.secondary} href="#billing">Explore billing software</Link>
          </div>
        </div>
      </section>

      <Security />
      <Partnering />
      <Solutions />
      <CapabilityGrid items={services.map(({ id, slug, label, mark }) => ({ id, slug, label, mark }))} />
      <BillingWorkflow />
      <SelectedWork />

      <figure className={styles.commitment}>
        <figcaption>
          <Image src="/founders/adhiraj.png" alt="" width={72} height={72} />
          <div><strong>Adhiraj Dogra</strong><span>CEO, Playground AI</span></div>
        </figcaption>
        <p>Before we write code, we’ll sit down with the people who do the work. They’ll try the first version and help decide what changes before launch.</p>
      </figure>

      <div id="delivery"><SolutionFinder /></div>

      <div className={styles.enquiries}>
        <section id="questions" aria-labelledby="questions-title">
          <h2 id="questions-title">Project FAQs</h2>
          <div className={styles.answers}>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <Link href="/faqs">Visit the FAQ page <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
        <section className={styles.project} id="project" aria-labelledby="project-title">
          <h2 id="project-title">Talk through your project</h2>
          <p>What takes longer than it should? Walk us through one example and we’ll get back to you by email.</p>
          <ContactForm initialTopic="project" initialMessage="" projectStyle />
          <Link href="/contact">Other enquiries <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
      <StudioReel />
    </main>
  );
}
