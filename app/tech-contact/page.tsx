import Link from "next/link";
import { CalendarDays, Mail, MessageCircle } from "lucide-react";
import { ProjectWhatsApp } from "@/components/editorial/ProjectConversation";
import { ContactForm } from "@/components/editorial/ContactForm";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { contactEmail, isInquiryTopic } from "@/lib/contact-inquiry";
import { services } from "../tech-solutions/content";
import home from "../validation.module.css";
import styles from "../tech-solutions/pages.module.css";

export const metadata = pageMetadata(
  "Contact the software team",
  "Tell Playground about your project, request a discovery call or ask a question about software services.",
  "https://tech.tryplayground.net/contact",
);

type Props = { searchParams: Promise<{ service?: string; topic?: string }> };

export default async function TechContact({ searchParams }: Props) {
  const query = await searchParams;
  const topic = isInquiryTopic(query.topic) ? query.topic : "project";
  const service = topic === "project" && services.find(item => item.slug === query.service);

  return (
    <main id="main" className={`${home.page} ${styles.page}`}>
      <div className={styles.contact}>
        <div className={styles.intro}>
          <h1>Contact us</h1>
          <p>What would you like to build or change? A few sentences about your team and the tools you use are enough to get started.</p>
          <div className={styles.options}>
            <a href={`mailto:${contactEmail}`}><Mail size={19} aria-hidden="true" /> {contactEmail}</a>
            <Link href="/schedule-project"><CalendarDays size={19} aria-hidden="true" /> Request a 30-minute call</Link>
            <div><MessageCircle size={19} aria-hidden="true" /><ProjectWhatsApp /></div>
          </div>
        </div>
        <section className={styles.form} id="contact-form" aria-labelledby="message-title">
          <h2 id="message-title">Send a message</h2>
          <ContactForm key={service ? service.slug : topic} initialTopic={topic}
            initialMessage={service ? `I’d like to discuss your “${service.title}” service.\n\n` : ""} />
        </section>
      </div>
    </main>
  );
}
