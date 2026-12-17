import Image from "next/image";
import Link from "next/link";
import { services } from "./content";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import quote from "../FounderQuote.module.css";
import home from "../validation.module.css";
import { BillingWorkflow } from "./BillingWorkflow";
import { QuoteReveal } from "./QuoteReveal";
import { SolutionFinder } from "./SolutionFinder";
import styles from "./studio.module.css";
import { CapabilityGrid } from "./StudioShowcase";
import { previews } from "../case-studies/studies";
import { Screen } from "../case-studies/Screen";
import folio from "../case-studies/studies.module.css";

const selected = previews.filter(item => ["nightjar", "jobbit", "immersive-garden"].includes(item.slug));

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
          <h1 id="tech-title">Custom software for complex operations</h1>
          <p className={styles.lead}>We build software that connects to the tools your team already uses. Track supplier invoices, send them to the right person for approval and see what’s still waiting to be paid.</p>
          <div className={styles.actions}>
            <Link className={home.primary} href="/contact?topic=project">Discuss your workflow <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className={home.secondary} href="#billing">Explore billing software</Link>
          </div>
        </div>
      </section>

      <BillingWorkflow />
      <CapabilityGrid items={services.map(({ id, slug, label, mark }) => ({ id, slug, label, mark }))} />
      <section id="website-showcase" className={folio.selection} aria-labelledby="work-title">
        <header>
          <h2 id="work-title">Selected work</h2>
          <Link className={folio.more} href="/projects">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </header>
        <p className={folio.note}>Three illustrated case studies, from a trade callout to a digital exhibition.</p>
        <div className={folio.grid}>
          {selected.map(item => (
            <Link key={item.slug} className={folio.card} href={`/case-studies/${item.slug}`}>
              <Screen item={item} sizes="(max-width: 680px) 94vw, 410px" />
              <div className={folio.meta}>{item.name}<i />{item.category}</div>
              <div className={folio.cardTitle}><h3>{item.title}</h3><ArrowUpRight size={21} aria-hidden="true" /></div>
            </Link>
          ))}
        </div>
      </section>

      <figure className={`${quote.quote} ${styles.projectQuote}`}>
        <blockquote><QuoteReveal text="“They shipped on time, stayed on for maintenance and saved us over A$80,000.”" /></blockquote>
        <figcaption>
          <span className={quote.rule} aria-hidden="true" />
          <div><strong>Gagan</strong><span>Marketing at FieldsAI</span></div>
          <Image className={quote.avatar} src="/research/startup-graveyard/gagan.png" alt="" width={45} height={45} />
        </figcaption>
      </figure>

      <div id="delivery"><SolutionFinder /></div>

      <div className={styles.previews}>
        <section id="questions" aria-labelledby="questions-title">
          <Link href="/faqs">
            <div>
              <h2 id="questions-title">Project FAQs</h2>
              <p>Find out how we estimate costs, agree on code ownership and plan support after launch.</p>
              <span>Read the FAQs <ArrowUpRight size={17} aria-hidden="true" /></span>
            </div>
            <Image src="/tech-solutions/faq-laptop-figure.webp" alt="" width={796} height={1100} sizes="150px" />
          </Link>
        </section>
        <section id="project" aria-labelledby="project-title">
          <Link href="/contact">
            <div>
              <h2 id="project-title">Talk through your project</h2>
              <p>Tell us what slows your team down. A short description is enough to start.</p>
              <span>Contact us <ArrowUpRight size={17} aria-hidden="true" /></span>
            </div>
            <Image src="/tech-solutions/service-launch.webp" alt="" width={200} height={200} sizes="150px" />
          </Link>
        </section>
      </div>
    </main>
  );
}
