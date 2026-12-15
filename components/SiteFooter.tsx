"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { Mark } from "@/components/ui/Primitives";

const groups = [
  { title: "Product", links: [
    ["Overview", "/product"], ["Try the walkthrough", "/product#walkthrough"],
    ["Pricing", "/pricing"], ["Join workspace", "/join"],
  ] },
  { title: "Resources", links: [
    ["Startup Graveyard", "/startup-graveyard"], ["Market research", "/market-research"],
    ["Product simulation", "/simulation-theatre"], ["Customer interviews", "/human-research"],
  ] },
  { title: "Company", links: [
    ["About us", "/about"], ["Software Solutions", "/tech-solutions"],
    ["Become a tester", "/become-a-tester"], ["Pilot waitlist", "/waitlist"],
  ] },
  { title: "Support", links: [
    ["Contact us", "/contact"], ["Request a study", "/run-a-test"],
    ["Book a discovery call", "/schedule-project"], ["Sign in", "/sign-in"],
  ] },
];

export function SiteFooter() {
  const path = "/" + useSelectedLayoutSegments().join("/");
  if (path === "/tech-home" || (process.env.NODE_ENV === "development" && path === "/tech-solutions")) {
    const home = path === "/tech-home" ? "/" : "/tech-solutions";
    const techGroups = [
      { title: "Explore", links: [["Home", home], ["Services", `${home}#services`], ["Work", `${home}#website-showcase`]] },
      { title: "Company", links: [["Why Playground", `${home}#delivery`], ["Insights", "/market-research"], ["Our team", "/about"], ["FAQs", `${home}#questions`], ["Contact", `${home}#project`]] },
      { title: "Policies", links: [["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"], ["Cookies", "/cookies"], ["Refunds", "/contact?topic=refund"], ["Accessibility", "/contact?topic=accessibility"], ["Cookie settings", "/cookies"]] },
    ];
    return <footer className="pg-footer"><div className="pg-wrap"><div className="pg-footgrid pg-tech-footgrid">
      <div><Link className="pg-lockup" href={home}><Mark />playground</Link><p>Websites, software and AI for your business.</p></div>
      {techGroups.map(group => <div key={group.title}><h2>{group.title}</h2>{group.links.map(([label, href]) => <Link key={label} href={href} prefetch={false}>{label}</Link>)}</div>)}
    </div><div className="pg-footbase"><span>© {new Date().getFullYear()} Playground</span></div></div></footer>;
  }
  return (
    <footer className="pg-footer">
      <div className="pg-wrap">
        <div className="pg-footgrid">
          <div>
            <Link className="pg-lockup" href="/">
              <Mark />
              playground
            </Link>
            <p>Find testers, run interviews and decide what to build.</p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, href]) => (
                <Link key={href} href={href} prefetch={false}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="pg-footbase">
          <span>© {new Date().getFullYear()} Playground</span>
          <div>
            {[
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
              ["Cookies", "/cookies"],
              ["Trust", "/trust"],
            ].map(([label, href]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
