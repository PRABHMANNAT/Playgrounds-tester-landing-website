import type { ComponentProps } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accessibility, Cookie, FileText, Fingerprint, ReceiptText, Settings2 } from "lucide-react";
import { pageMetadata } from "@/components/editorial/FieldGuide";
import { PolicyLayout } from "@/components/editorial/PolicyLayout";
import { techPolicyBase, techPolicyLinks, type TechPolicySlug } from "@/lib/tech-policies";

type PolicyContent = {
  intro: string;
  artwork: string;
  heroImage?: string;
  icon: typeof Cookie;
  contactHref?: string;
  sections: ComponentProps<typeof PolicyLayout>["sections"];
};

const privacyContact = "/contact?topic=privacy";
const projectContact = "/contact?topic=project";
const policies: Record<TechPolicySlug, PolicyContent> = {
  privacy: {
    intro: "How Playground Software Solutions handles the information you share when you enquire about a project or work with us.",
    artwork: "privacy",
    icon: Fingerprint,
    contactHref: privacyContact,
    sections: [
      {
        title: "What you share with us",
        content: <p>The project form asks for your reply email and a description of your project. If you request a discovery call, we also ask for your name and preferred date, time and time zone.</p>,
      },
      {
        title: "How we use your information",
        content: <p>We use your details to respond, discuss scope and coordinate next steps. Submitted messages are delivered to our team inbox through Gmail. If a project needs access to your systems or data, discuss that access with the team before sharing anything sensitive.</p>,
      },
      {
        title: "Browsing and data requests",
        content: <p>Our hosting provider may process connection details to serve pages and limit misuse. Read our <Link href={`${techPolicyBase}/cookies`}>cookie information</Link>, or <Link href={privacyContact}>contact us</Link> to ask about, correct or request removal of information you shared.</p>,
      },
    ],
  },
  terms: {
    intro: "What to expect when you explore our work, send a project enquiry or discuss a software engagement with Playground.",
    artwork: "terms",
    icon: FileText,
    contactHref: projectContact,
    sections: [
      {
        title: "Project enquiries and examples",
        content: <p>Submitting an enquiry starts a conversation. Scope, price, delivery dates and the terms of paid work are agreed separately. Portfolio concepts illustrate the kinds of work we can build and may differ from what your project needs.</p>,
      },
      {
        title: "Your project agreement",
        content: <p>Review the written agreement for deliverables, payment milestones, ownership, licences and any ongoing support. Raise questions about the scope or terms with the team before work begins.</p>,
      },
      {
        title: "Information you send us",
        content: <p>Share only materials you have permission to share. Leave passwords, payment details and private customer records out of an initial enquiry. Discuss how to share sensitive project material with the team first.</p>,
      },
    ],
  },
  cookies: {
    intro: "What to know about cookies and browser storage when you visit the Software Solutions site.",
    artwork: "cookies",
    icon: Cookie,
    contactHref: privacyContact,
    sections: [
      {
        title: "Browsing the tech site",
        content: <p>You can browse the Software Solutions site and send a project enquiry without signing into a Playground workspace. This site has no advertising cookies or third-party analytics provider enabled by default.</p>,
      },
      {
        title: "Other Playground sites and external links",
        content: <p>The main Playground site has a separate <Link href="/cookies">cookie notice</Link> for its workspace and session cookie. External websites manage their own cookies and browser storage.</p>,
      },
      {
        title: "Your browser controls",
        content: <p>Use your browser to review, block or clear site data. See <Link href={`${techPolicyBase}/cookie-settings`}>Cookie settings</Link> for details.</p>,
      },
    ],
  },
  refunds: {
    intro: "How to ask about a payment, cancellation or refund for your Playground software project.",
    artwork: "trust",
    heroImage: "/tech-solutions/policy-art/coastal-boats.webp",
    icon: ReceiptText,
    contactHref: projectContact,
    sections: [
      {
        title: "Check your project agreement",
        content: <p>This website does not take payment for projects. For a paid engagement, refer to your signed agreement for payment milestones, cancellation terms and any refund provisions.</p>,
      },
      {
        title: "Contact us about a payment",
        content: <p>Reply to your project contact or <Link href={projectContact}>send us a message</Link> with your project name, invoice reference and what you would like us to review. Please leave card and bank details out of your message.</p>,
      },
    ],
  },
  accessibility: {
    intro: "Tell us if you have trouble using the site, viewing our work or getting in touch about a project.",
    artwork: "trust",
    heroImage: "/tech-solutions/policy-art/mountain-rowboat.webp",
    icon: Accessibility,
    sections: [
      {
        title: "Report a barrier",
        content: <p>Share the page you were using, what you were trying to do and where you got stuck. If you are comfortable sharing your browser or assistive technology, that can help us understand the issue.</p>,
      },
      {
        title: "Ask for another way to contact us",
        content: <p>If the project form is difficult to use, email <a href="mailto:contact@tryplayground.net">contact@tryplayground.net</a>. Tell us if you need information in a different format or prefer another way to discuss your project.</p>,
      },
    ],
  },
  "cookie-settings": {
    intro: "Use your browser to control what the Software Solutions website can store on your device.",
    artwork: "cookies",
    icon: Settings2,
    contactHref: privacyContact,
    sections: [
      {
        title: "Optional cookies",
        content: <p>The tech site does not offer optional cookie categories to switch on or off. You can browse the site without making a cookie choice.</p>,
      },
      {
        title: "Manage site data",
        content: <p>Open your browser’s privacy or site settings, find the list of stored site data, and search for <code>tech.tryplayground.net</code>. From there you can review and remove stored data or manage the site’s permissions. Clearing data for other Playground sites can sign you out of those sites.</p>,
      },
    ],
  },
};

const navigation = techPolicyLinks.map(({ slug, label }) => ({
  href: `${techPolicyBase}/${slug}`,
  name: label,
  icon: policies[slug].icon,
}));

type PageProps = { params: Promise<{ policy: string }> };

export function generateStaticParams() {
  return techPolicyLinks.map(({ slug }) => ({ policy: slug }));
}

export const dynamicParams = false;

async function getPolicy(params: PageProps["params"]) {
  const { policy } = await params;
  const link = techPolicyLinks.find(({ slug }) => slug === policy);
  if (!link) notFound();
  return { link, content: policies[link.slug] };
}

export async function generateMetadata({ params }: PageProps) {
  const { link, content } = await getPolicy(params);
  return pageMetadata(link.label, content.intro, `https://tech.tryplayground.net${techPolicyBase}/${link.slug}`);
}

export default async function TechPolicyPage({ params }: PageProps) {
  const { link, content } = await getPolicy(params);
  return (
    <PolicyLayout
      page={`${techPolicyBase}/${link.slug}`}
      title={link.label}
      intro={content.intro}
      sections={content.sections}
      variant={{
        artwork: content.artwork,
        heroImage: content.heroImage,
        eyebrow: "Playground Software Solutions",
        action: "Read more",
        contactTitle: "Questions for Playground?",
        contactCopy: "Get in touch with the Software Solutions team.",
        contactHref: content.contactHref ?? "/contact",
        navigation,
      }}
    />
  );
}
