import { ArrowUpRight, ClipboardList, Layers, ShieldCheck } from "lucide-react";
import styles from "./studio.module.css";

const principles = [
  { icon: ClipboardList, title: "Map the workflow", text: <>We walk through how work moves between teams and document <strong>approval rules and exceptions</strong>.</> },
  { icon: Layers, title: "Connect existing systems", text: <>We check the APIs, data and records each team needs, then <strong>plan integrations and migration</strong>.</> },
  { icon: ShieldCheck, title: "Test before rollout", text: <>We test roles, permissions and edge cases with your team before <strong>a staged rollout and handover</strong>.</> },
];

export function SolutionFinder() {
  return (
    <section className={styles.buildApproach} aria-labelledby="finder-title">
      <div className={styles.buildCards}>
        {principles.map(({ icon: Icon, title, text }) => (
          <article className={styles.buildCard} key={title}>
            <h3>
              <span className={styles.buildIcon}><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
              {title}
            </h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className={styles.buildCopy}>
        <p className={styles.eyebrow}>ENTERPRISE SOFTWARE DELIVERY</p>
        <h2 id="finder-title">How we deliver complex projects</h2>
        <p>We work with finance, operations and IT to agree on scope, milestones and who owns the system after launch.</p>
        <p>For larger builds, we can release a first workflow, check it against real operating scenarios and expand in stages.</p>
        <a className={styles.darkButton} href="/schedule-project">Book a discovery call <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
