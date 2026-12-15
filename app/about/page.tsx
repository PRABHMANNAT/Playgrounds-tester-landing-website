import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { SketchIcon } from "../SketchIcon";
import toolIcon from "../tool-icon.module.css";
import home from "../validation.module.css";
import { Globe } from "./Globe";
import { TiltCard } from "./TiltCard";
import styles from "./about.module.css";

export const metadata = pageMetadata(
  "About Playground",
  "Meet Playground’s founders and the global network of engineers and testers who help startups try out new ideas.",
  "/about",
);

const founders = [
  {
    name: "Prabhmannat Singh", role: "CTO", photo: "prabhmannat.jpeg",
    experience: <><span>FDE at KWTC UK</span>{" "}<span>Ex-Deloitte intern</span></>,
    detail: <><a href="https://doi.org/10.1109/ACROSET66531.2025.11280738"
      aria-label="Read the Swasth AI healthcare research paper published by IEEE">
      Swasth AI <ArrowUpRight size={15} aria-hidden />
    </a> in partnership with Microsoft</>,
  },
  {
    name: "Veer Virk", role: "CMO", photo: "veer.jpg",
    experience: "AI engineer at IBM",
    detail: "Previously at EY",
  },
  {
    name: "Adhiraj Dogra", role: "CEO", photo: "adhiraj.png",
    experience: "Machine learning researcher",
    detail: "NSW Health",
  },
];

const tools = [
  ["compass", "green", "Atlas", "Save what you learn from customers."],
  ["audience", "blue", "Sherlock", "Find testers and industry experts."],
  ["interview", "gold", "Meet", "Book and run video calls."],
  ["market", "rose", "Socrates", "Compare competing products."],
] as const;

const universities = [
  "University of Sydney", "University of Technology Sydney", "UNSW Sydney",
  "University of Melbourne", "Australian National University", "Monash University",
];

const paths = [
  {
    image: "/about/research-garden.webp",
    label: "Product research",
    title: "Find out what to build.",
    body: <><strong>Find potential customers.</strong> Watch them try your idea and see where they get stuck.</>,
    action: "Explore Playground",
    href: "/product",
  },
  {
    image: "/about/studio-computer.webp",
    label: "Software Solutions",
    title: "Build it with us.",
    body: <>Tell us what you need and when. We’ll agree on <strong>what to build and what it costs</strong> before we start.</>,
    action: "Plan a build",
    href: "/tech-solutions",
  },
];

export default function Page() {
  return <main id="main" className={home.page + " " + styles.about}>
    <header className={styles.hero}>
      <Image src="/about/hillside-wide.webp" alt="" fill preload sizes="(max-width: 680px) 950px, 100vw" />
      <h1>We’re <em>Playground.</em></h1>
      <p>We help founders test ideas with the people who’ll use them.</p>
      <a href="#story" className={styles.down}>Our story <ArrowDown size={17} aria-hidden /></a>
    </header>

    <section className={styles.toolSection} aria-labelledby="tools-title">
      <h2 id="tools-title">Inside Playground</h2>
      <ul className={styles.tools} aria-labelledby="tools-title">
        {tools.map(([kind, tone, title, description]) => <li key={kind}>
          <span className={toolIcon.badge + " " + toolIcon[tone]}><SketchIcon kind={kind} /></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ul>
    </section>

    <section id="story" aria-labelledby="story-title" className={styles.story}>
      <div className={styles.editorialRow}>
        <div className={styles.prose}>
          <h2 id="story-title">Why we built Playground</h2>
          <p>We built Playground to make it easier for founders to talk to the people who might use their products. Finding the right people takes time, especially when you’re still working out what to build.</p>
          <p>Start with one thing you need to learn. Ask people how they solve the problem today, then show them an early version and see whether it makes the job easier.</p>
          <p>Today, our network includes engineers from <strong>UTS</strong> and <a href="https://www.topuniversities.com/university-rankings-articles/world-university-rankings/top-universities-australia">Australia’s top five universities</a>.</p>
          <ul className={styles.universities} aria-label="Australian universities represented in our network">
            {universities.map(name => <li key={name}>{name}</li>)}
          </ul>
        </div>
        <div className={styles.operaArtwork}>
          <Image src="/about/sydney-opera.webp" alt="Watercolour illustration of the Sydney Opera House" fill sizes="(max-width: 760px) 88vw, 48vw" />
        </div>
      </div>

      <p className={styles.storyNote}>
        When you ask for feedback, look for people who already do the work your product is meant to help with.
        If you’re building a tool for code reviews, ask an engineer to walk you through their last review.
        Find out what they checked first, where they had to wait, and whether they needed another app to find something.
        Bring an early version to the next conversation and ask someone to do the same task.
        You’ll see which steps your tool makes easier and where people still need their usual tools.
      </p>

      <div className={styles.editorialRow + " " + styles.vision}>
        <div className={styles.prose}>
          <span className={styles.kicker}>How we test</span>
          <h2>Test an early version</h2>
          <p>If you’re building a booking app, show someone a mock-up and ask them to move an appointment to Friday. Let them try without pointing out which button to press.</p>
          <p>Notice where they hesitate and what they expect to happen next. If several people miss the “Reschedule” button, move it closer to the appointment details and run the same task again.</p>
        </div>
        <div className={styles.eyesArtwork}>
          <Image src="/about/marble-eyes.webp" alt="Fragment of a marble sculpture showing two eyes and a nose" fill sizes="(max-width: 760px) 75vw, 37vw" />
        </div>
      </div>
    </section>

    <section className={styles.team} id="founders" aria-labelledby="team-title">
      <span className={styles.kicker}>Engineering, AI and healthcare</span>
      <h2 id="team-title">Meet the founders.</h2>
      <div className={styles.people}>
        {founders.map(({ name, role, photo, experience, detail }) => <article key={name}>
          <div className={styles.portrait}>
            <Image src={"/founders/" + photo} alt={name} fill sizes="(max-width: 680px) 90vw, 365px" />
          </div>
          <div className={styles.byline}><h3>{name}</h3><span>{role}</span></div>
          <p><strong>{experience}</strong></p>
          <p>{detail}</p>
        </article>)}
      </div>
    </section>

    <section aria-labelledby="testers-title" className={styles.world}>
      <div className={styles.worldCopy}>
        <span className={styles.kicker}>Our global network</span>
        <h2 id="testers-title">Engineers from around the globe.</h2>
        <p>Join our network of engineers and testers and help founders spot problems before launch.</p>
        <p>Try a product and tell the team where you got stuck. No research experience needed.</p>
        <Link className={styles.actionLink + " " + styles.testerLink} href="/become-a-tester">
          Become a tester <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
      <Globe />
    </section>

    <section className={styles.paths} aria-labelledby="paths-title">
      <h2 id="paths-title">What are you working on?</h2>
      <div className={styles.links}>
        {paths.map(({ image, label, title, body, action, href }) => <TiltCard key={href}>
          <Link href={href} className={styles.pathLink}>
            <div className={styles.cover}>
              <Image src={image} alt="" fill sizes="(max-width: 680px) calc(100vw - 60px), (max-width: 1250px) 44vw, 544px" />
            </div>
            <div className={styles.invitation}>
              <span className={styles.kicker}>{label}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className={styles.actionLink + " " + styles.cardAction}>{action} <ArrowUpRight size={19} aria-hidden /></span>
            </div>
          </Link>
        </TiltCard>)}
      </div>
      <div className={styles.contact + " " + home.greenPaper}>
        <div>
          <h3>Get in touch.</h3>
          <p>Tell us what you’d like to study, build or test.</p>
        </div>
        <Link href="/contact" className={home.primary + " " + styles.contactLink}>
          Talk to the team <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  </main>;
}
