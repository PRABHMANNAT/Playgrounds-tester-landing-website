import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/editorial/ContactForm";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import quote from "../FounderQuote.module.css";
import home from "../validation.module.css";
import { BillingWorkflow } from "./BillingWorkflow";
import { QuoteReveal } from "./QuoteReveal";
import { SolutionFinder } from "./SolutionFinder";
import styles from "./studio.module.css";
import { CapabilityGrid, WebsiteShowcase } from "./StudioShowcase";

export const metadata = pageMetadata(
  "Enterprise Software Solutions",
  "Custom software for supplier invoicing, billing, approvals and reconciliation, plus portals, integrations and workflow automation.",
  "/tech-solutions",
);

const services = [
  {
    id: "new-product", tone: "blue", art: "launch",
    title: "Custom applications and portals",
    points: [
      "Build staff dashboards, supplier portals and web or mobile apps.",
      "Give each team access to the records and actions it needs.",
      "Test the workflow with staff and customers before rollout.",
    ],
  },
  {
    id: "software-design", tone: "peach", art: "design",
    title: "Websites and digital experiences",
    points: [
      "Build websites that make complex services easy to understand.",
      "Improve search visibility and make enquiries easier to submit.",
      "Improve the steps where visitors leave a signup or checkout.",
    ],
  },
  {
    id: "existing-software", tone: "green", art: "takeover",
    title: "Modernise existing software",
    points: [
      "Review legacy or unfinished applications before choosing what to replace.",
      "Validate migrated records and move teams over in stages.",
      "Test access controls and performance before release.",
    ],
  },
  {
    id: "data-ai", tone: "yellow", art: "automation",
    title: "Integrations and automation",
    points: [
      "Connect accounting, procurement and other operational systems.",
      "Automate routing, reminders and recurring reports.",
      "Use AI for tasks such as sorting requests, with staff review where decisions matter.",
    ],
  },
  {
    id: "retail-systems", tone: "lavender", art: "retail",
    title: "Retail POS & inventory management",
    points: [
      "Connect Cin7 or another inventory platform to your point of sale and online store.",
      "Manage stocktakes, transfers, SKUs and pricing.",
      "Match register sales to payments and flag discrepancies.",
      "Give teams visibility into stock and daily sales across locations.",
    ],
  },
] as const;

const questions = [
  ["Do I need a technical brief?", "A description of the workflow is enough. We’ll ask who uses it, what systems it touches and where work gets held up."],
  ["Can you work with the tools we already use?", "We check the APIs, data exports and permissions available in your finance and operational systems before recommending an integration."],
  ["Can we start with one workflow?", "Yes. For billing, we can start with one invoice type or one approval process, then expand after your team has tested it."],
  ["How much will it cost, and how long will it take?", "We scope the work around your requirements, integrations and rollout needs, then agree on a price, milestones and any ongoing costs."],
  ["Can you take over an existing project?", "We can audit the code, data and integrations, then agree on what to retain, fix or replace."],
  ["Who owns the code?", "We set out ownership, repository access and any third-party licences in the project agreement before work begins."],
  ["How do you handle access and sensitive data?", "We agree on what each role can see and change, how activity is recorded and which data your systems need to exchange. We test those controls before rollout."],
  ["Are there ongoing hosting or software costs?", "Where hosting, integrations or third-party licences have ongoing costs, we identify them during scoping and agree who will manage them."],
  ["What happens after launch?", "We document the system, hand it over to your team and agree on any ongoing maintenance and support."],
] as const;

export default function TechSolutions() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="tech-title">
        <div className={styles.heroArt} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>PLAYGROUND / SOFTWARE SOLUTIONS</p>
          <h1 id="tech-title">Custom software for complex operations</h1>
          <p className={styles.lead}>We build enterprise software for finance and operations teams. Bring supplier invoicing, approvals and reporting into a workflow that fits the systems you already use.</p>
          <div className={styles.actions}>
            <a className={home.primary} href="#project">Discuss your workflow <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className={home.secondary} href="#billing">Explore billing software</a>
          </div>
        </div>
      </section>

      <BillingWorkflow />
      <CapabilityGrid />
      <WebsiteShowcase />

      <figure className={`${quote.quote} ${styles.projectQuote}`}>
        <blockquote><QuoteReveal text="“They shipped on time, stayed on for maintenance and saved us over A$80,000.”" /></blockquote>
        <figcaption>
          <span className={quote.rule} aria-hidden="true" />
          <div><strong>Gagan</strong><span>Marketing at FieldsAI</span></div>
          <Image className={quote.avatar} src="/research/startup-graveyard/gagan.png" alt="" width={45} height={45} />
        </figcaption>
      </figure>

      <section className={styles.services} id="services" aria-labelledby="services-title">
        <div className={styles.sectionIntro}>
          <h2 id="services-title">How we can help your team</h2>
        </div>
        <div className={styles.serviceGrid}>
          {services.map(({ id, title, tone, art, points }) => (
            <article key={id} id={id} aria-labelledby={id + "-title"} className={`${styles.service} ${styles[tone]}`}>
              <div>
                <h3 id={id + "-title"}>{title}</h3>
                <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
              <Image className={styles.serviceArt} src={`/tech-solutions/service-${art}.webp`} alt="" width={280} height={280} sizes="(max-width: 600px) 64px, (max-width: 950px) 78px, 120px" />
            </article>
          ))}
        </div>
      </section>

      <div id="delivery"><SolutionFinder /></div>

      <section className={styles.faq} id="questions" aria-labelledby="questions-title">
        <div className={styles.faqHeading}>
          <p className={styles.eyebrow}>COMMON QUESTIONS</p>
          <h2 id="questions-title">Before we start.</h2>
          <Image className={styles.faqFigure} src="/tech-solutions/faq-laptop-figure.webp" alt="" width={796} height={1100} sizes="(max-width: 700px) 190px, 300px" />
        </div>
        <div className={styles.answers}>
          {questions.map(([question, answer], index) => (
            <details key={question}>
              <summary><span className={styles.faqNumber}>{String(index + 1).padStart(2, "0")}</span><span>{question}</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.contact} id="project" aria-labelledby="project-title">
        <div className={styles.contactCopy}>
          <p className={styles.eyebrow}>LET’S WORK TOGETHER</p>
          <h2 id="project-title">Talk through your project</h2>
          <p>Tell us which workflow needs to change and what systems it touches. We’ll work through scope, access controls, integrations and rollout with your team.</p>
          <span className={styles.contactNote}>A short workflow outline is enough.</span>
        </div>
        <div className={styles.formCard}>
          <div className={styles.formIntro}>
            <span className="brand-mark" aria-hidden="true" />
            <h3>Start a conversation.</h3>
          </div>
          <ContactForm initialTopic="project" initialMessage="" projectStyle />
        </div>
      </section>
    </main>
  );
}
