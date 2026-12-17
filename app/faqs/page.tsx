import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { questions } from "../tech-solutions/content";
import home from "../validation.module.css";
import studio from "../tech-solutions/studio.module.css";
import styles from "../tech-solutions/pages.module.css";

export const metadata = pageMetadata(
  "Software project FAQs",
  "Answers about project briefs, pricing, existing software, data access, code ownership and support after launch.",
  "https://tech.tryplayground.net/faqs",
);

export default function FAQs() {
  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <div className={styles.faq}>
        <header>
          <h1>Project FAQs</h1>
          <p>Planning a build? Find out what to prepare, how we scope the work and what happens after launch.</p>
          <Image src="/tech-solutions/faq-laptop-figure.webp" alt="" width={796} height={1100} sizes="(max-width: 760px) 120px, 240px" />
        </header>
        <div className={studio.answers}>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <nav className={styles.actions} aria-label="More information">
        <Link className={home.primary} href="/contact?topic=general">Ask a question <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <Link className={styles.inline} href="/how-we-work">How we work</Link>
      </nav>
    </main>
  );
}
