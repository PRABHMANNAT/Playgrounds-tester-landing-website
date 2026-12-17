import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../validation.module.css";
import styles from "../tech-solutions/pages.module.css";

export const metadata = pageMetadata(
  "How we work",
  "See how Playground maps a workflow, plans integrations, tests the first release and hands software over to your team.",
  "https://tech.tryplayground.net/how-we-work",
);

const steps = [
  ["Walk through a real task", "Show us what happens from the first request to the last handover. We’ll ask who does each step, where records live and when someone has to make an exception.", "A workflow map and a list of the problems to solve first."],
  ["Agree on the first release", "We check which systems can exchange data, what access each role needs and which records have to move. Together we choose one part of the process to build and agree on costs and milestones.", "A written scope, including what stays in your existing tools."],
  ["Put the software in people’s hands", "The people who do the work try the new flow with sample records. For an invoice approval, that means testing a missing purchase order, a duplicate and an absent approver as well as a routine payment.", "A working version your team can review against agreed scenarios."],
  ["Roll out and hand over", "We check migrated records, introduce the change in stages and document how to run the system. We agree on who handles access, maintenance and future changes.", "Operating notes, access arrangements and a support plan."],
];

export default function HowWeWork() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <header className={`${styles.banner} ${styles.coast}`}>
        <h1>How we work</h1>
        <p>Start with one task your team does every day. Here’s how we take it from a walkthrough to working software.</p>
      </header>
      <ol className={styles.steps}>
        {steps.map(([title, text, result], index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h2>{title}</h2>
            <div><p>{text}</p><p><strong>What you get</strong> {result}</p></div>
          </li>
        ))}
      </ol>
      <nav className={styles.actions} aria-label="Project planning">
        <Link className={home.primary} href="/schedule-project">Request a call <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <Link className={styles.inline} href="/faqs">Read the FAQs</Link>
      </nav>
    </main>
  );
}
