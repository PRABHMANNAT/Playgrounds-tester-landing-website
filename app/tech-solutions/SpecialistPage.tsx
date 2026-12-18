import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import home from "../validation.module.css";
import folio from "../case-studies/studies.module.css";
import styles from "./specialist.module.css";

type Brief = {
  label: string;
  title: string;
  art: string;
  intro: string;
  example: string;
  steps: [string, string][];
  sections: [title: string, challenge: string, response: string][];
  handover: string;
};

export default function SpecialistPage({ brief }: { brief: Brief }) {
  return (
    <main id="main" className={`${home.page} ${folio.page} ${styles.specialist}`}>
      <article className={folio.wrap}>
        <header className={styles.opening}>
          <div>
            <span className={styles.kicker}>{brief.label}</span>
            <h1>{brief.title}</h1>
            <Link className={folio.action} href="/contact">Start a project <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className={styles.print}>
            <Image src={brief.art} alt="" fill unoptimized loading="eager" />
          </div>
        </header>
        <p className={styles.lead}>{brief.intro}</p>
        <section className={styles.example}>
          <span className={styles.kicker}>Example workflow</span>
          <h2>{brief.example}</h2>
          <ol>
            {brief.steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </section>
        {brief.sections.map(([title, challenge, response]) => (
          <section className={styles.chapter} key={title}>
            <h2>{title}</h2>
            <div><p>{challenge}</p><p>{response}</p></div>
          </section>
        ))}
        <section className={styles.chapter}>
          <h2>Before launch</h2>
          <div>
            <p>{brief.handover}</p>
            <Link className={folio.action} href="/contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </article>
    </main>
  );
}
