import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import home from "../validation.module.css";
import folio from "../case-studies/studies.module.css";
import styles from "./position.module.css";

export const metadata = pageMetadata(
  "Playground Tech & AI",
  "Where AI fits into research, design and development, and who decides what goes live.",
  "https://tech.tryplayground.net/playground-tech-and-ai",
);

export default function Position() {
  return (
    <main id="main" className={`${home.page} ${folio.page}`}>
      <article className={folio.wrap}>
        <header className={styles.heading}>
          <h1>Playground Tech &amp; AI</h1>
          <div aria-hidden="true" className={styles.orbit} />
        </header>
        <div className={styles.essay}>
          <h2>Our position on use of AI and agentic workflows</h2>
          <div>
            <p>AI tools are everywhere in our industry, promising to do more, faster and cheaper, provided you can accept the tradeoffs.</p>
            <p>At Playground Tech, while we’re interested in the benefits they can add, they can’t come at the expense of our craft. We believe craft is something you practice and refine over time. It can’t be substituted, and it’s not something we’re willing to compromise.</p>
            <p>We approach the AI landscape with a mixture of excitement and caution. The growing noise around these tools makes it increasingly difficult to separate utility from novelty, and we want to make sure our decisions are careful, measured and proven.</p>
            <h3>Where it helps</h3>
            <p>Take a round of customer interviews. A tool can help group observations and find passages worth revisiting. A researcher still needs to read the original conversation. One hesitant answer can tell you more about a design than a dozen neatly categorised comments.</p>
            <p>In the studio, a quick prototype can settle a design question before we spend a week building the wrong thing. In development, an assistant can suggest test cases, trace an unfamiliar dependency or draft a migration for review.</p>
            <h3>Who makes the call?</h3>
            <p>An agent can follow a sequence of steps. It needs a clear brief, a limit on what it can access and a point where it hands the work back. For a billing tool, that might mean identifying two invoices that look alike and showing the evidence. A person decides whether to cancel a payment.</p>
            <p>We expect the person responsible for a change to be able to explain it, test it and reverse it. That applies just as much to a few suggested lines of code as it does to a whole feature.</p>
            <h3>What we agree with you</h3>
            <p>Before using a tool with project material, we discuss which information it needs, where that information goes and what stays private. Often the best way to test an idea is to use a fictional account and a handful of sample records.</p>
            <p>If an AI feature will affect your customers, we’ll walk through a wrong answer together. Who will spot it? What can the customer do next? Those answers shape whether the feature belongs in the product.</p>
            <Link className={folio.action} href="/contact">Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </article>
    </main>
  );
}
