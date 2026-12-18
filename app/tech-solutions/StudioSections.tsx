import Image from "next/image";
import Link from "next/link";
import SolutionArt from "./SolutionArt";
import { ArrowDown, ArrowUpRight, KeyRound, ListChecks, ShieldCheck } from "lucide-react";
import { previews } from "../case-studies/studies";
import { services } from "./content";
import { DottedGlobe } from "./DottedGlobe";
import isoQuality from "./iso-9001.png";
import isoSecurity from "./iso-27001.png";
import aws from "./aws-partner.png";
import styles from "./features.module.css";

// The reference companies' badges and figures are for local design review only.
export const referencePreview = process.env.NODE_ENV === "development" && process.env.PLAYGROUND_TECH_PREVIEW === "1";

export function Security() {
  return (
    <section aria-labelledby="security-title" className={styles.security}>
      <div className={styles.lock} aria-hidden="true">
        <Image src="/tech-solutions/security-lock.jpg" alt="" width={1200} height={1200} unoptimized />
      </div>
      <div>
        <h2 id="security-title">Security from the ground up</h2>
        <p>When you’re building software that handles sensitive customer data or supports critical business processes, security can’t be an afterthought. {referencePreview
          ? <>Our <Link href="/how-we-work">ISO 27001 and ISO 9001 certified processes</Link> provide the governance, quality controls and security practices needed to deliver reliable software.</>
          : <>We agree on who can view, change and approve each record. Before launch, we test those permissions with your team and check that every change can be traced.</>}</p>
        {referencePreview ? (
          <div className={styles.badges}>
            <Image src={isoQuality} alt="ISO 9001 approved company" unoptimized />
            <Image src={isoSecurity} alt="ISO 27001 approved company" unoptimized />
            <Image src={aws} alt="AWS Select Consulting Partner" unoptimized />
          </div>
        ) : (
          <ul className={styles.practices}>
            <li><KeyRound />Access controls</li>
            <li><ListChecks />Activity logs</li>
            <li><ShieldCheck />Release checks</li>
          </ul>
        )}
      </div>
    </section>
  );
}

const figures = referencePreview ? [
  ["100%", "In-House Team"], ["150+", "Products Delivered"], ["143%", "Faster Delivery"],
] : [
  [previews.length, "Case studies"], [new Set(previews.map(p => p.category)).size, "Project categories"], [services.length, "Core services"],
];

export function Partnering() {
  return (
    <section id="partnering" className={styles.partner} aria-labelledby="partner-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="partner-title">Partnering With Playground</h2>
          <div>
            <p>You’re here because your business has outgrown off-the-shelf software.</p>
            <p>We partner with business owners and replace the tools slowing them down with custom software that unlocks growth, revenue and efficiency. {referencePreview
              ? "You deal directly with our senior team, all in-house in Brisbane."
              : "You work directly with the team designing and building your software."}</p>
          </div>
        </div>
        <dl className={styles.stats}>
          {figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className={styles.links}>
          <Link href="#project">Start a project <ArrowDown size={17} aria-hidden /></Link>
          <Link href="/projects">Our work <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </div>
      <DottedGlobe />
    </section>
  );
}

const solutions = [
  {
    title: "Custom Software Design & Development", art: "editor", href: "/services/applications",
    copy: ["We take you from concept to launch, designing and building custom software around your business so you get a product that’s built to scale, not a patchwork of workarounds."],
  },
  {
    title: "Recovery Mission (Software Audit)", art: "inspection", href: "/services/modernisation",
    copy: ["Stalled project, missed deadlines, or a product riddled with bugs?", "We step in, assess what’s salvageable, stabilise what’s broken and get your product back on track, so you stop burning budget and start shipping again."],
  },
  {
    title: "Ongoing Product Growth", art: "growth", href: "/how-we-work",
    copy: ["Launched, but not sure what comes next?", "The same senior team stays on after launch, shipping new features, improving performance and using real user data to grow revenue and retention, month after month."],
  },
] as const;

export function Solutions() {
  return (
    <section className={styles.solutions} aria-labelledby="solutions-title">
      <h2 id="solutions-title">Solutions We Deliver</h2>
      <div className={styles.stamps}>
        {solutions.map(({ title, copy, art, href }, index) => (
          <article className={styles.stamp} key={art}>
            <div className={styles.print}>
              <span aria-hidden="true">0{index + 1}</span>
              <SolutionArt name={art} />
            </div>
            <div className={styles.paper}>
              <h3>{title}</h3>
              {copy.map(line => <p key={line}>{line}</p>)}
              <Link href={href} aria-label={`Learn more about ${title}`}>Learn more <ArrowUpRight size={16} aria-hidden /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
