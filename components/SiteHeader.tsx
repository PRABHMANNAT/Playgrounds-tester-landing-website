"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/ui/Primitives";
import { ProjectConversation } from "@/components/editorial/ProjectConversation";
import { getTechNavigation } from "@/lib/tech-navigation";

const pages = [
  ["/tech-solutions", "Software Solutions"],
  ["/startup-graveyard", "Startup Graveyard"],
  ["/about", "About"],
];

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="pg-lockup" aria-label="Playground home" onClick={onClick}>
      <Mark />
      playground
    </Link>
  );
}

export function SiteHeader() {
  const path = "/" + useSelectedLayoutSegments().join("/");
  const techNavigation = getTechNavigation(path);

  if (techNavigation) {
    return <TechHeader {...techNavigation} />;
  }

  return <MarketingHeader path={path} />;
}

const specialistGroups = [
  { label: "Specialist Industries", links: [["Healthcare", "/industries/healthcare"], ["Agriculture", "/industries/agriculture"]] },
  { label: "Tech Solutions", links: [["Custom CRM", "/solutions/crm"], ["Headless CRM", "/solutions/headless-crm"], ["Headless CMS", "/solutions/headless-cms"]] },
];

function TechHeader({ home, showHome, currentPage }: { home: string; showHome: boolean; currentPage?: string }) {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string>();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    setGroup(undefined);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1241px)");
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  const links = [
    ...(showHome ? [["Home", home]] : []),
    ["Work", "/projects"],
    ["Case studies", "/case-studies"],
    ["Services", "/services"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];
  function menus(mobile: boolean) {
    return specialistGroups.map(({ label, links }, index) => {
      const id = "specialist-" + (mobile ? "mobile-" : "desktop-") + index;
      const expanded = group === id;
      return (
        <div key={id} className="pg-specialist" onBlur={event => {
          if (expanded && !event.currentTarget.contains(event.relatedTarget)) setGroup(undefined);
        }}>
          <button type="button" id={id + "-trigger"} aria-expanded={expanded} aria-controls={id}
            onClick={() => setGroup(expanded ? undefined : id)}>
            {label} <ChevronDown size={15} aria-hidden="true" />
          </button>
          <div id={id} hidden={!expanded}>
            {expanded && links.map(([text, href]) =>
              <Link key={href} href={href} aria-current={href === currentPage ? "page" : undefined} onClick={close}>
                {text}<ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      );
    });
  }

  return (
    <header ref={header} className="pg-header" onKeyDown={event => {
      if (event.key !== "Escape") return;
      if (group) {
        document.getElementById(group + "-trigger")?.focus();
        setGroup(undefined);
      } else if (open) {
        close();
        toggle.current?.focus();
      }
    }}>
      <div className="pg-navbar pg-techbar">
        <Link href={home} onClick={close} className="pg-lockup" aria-label="Playground home"><Mark />playground</Link>
        <nav className="pg-toplinks" aria-label="Tech navigation">
          {links.map(([label, href]) => <Link key={label} href={href} aria-current={href === currentPage ? "page" : undefined}>{label}</Link>)}
          {menus(false)}
        </nav>
        <ProjectConversation compact messageHref="/contact?topic=project#contact-form" />
        <button ref={toggle} className="pg-menu" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="pg-tech-mobile" onClick={() => open ? close() : setOpen(true)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav id="pg-tech-mobile" className="pg-mobile" aria-label="Mobile tech navigation" hidden={!open}>
        {links.map(([label, href]) => <Link key={label} href={href} aria-current={href === currentPage ? "page" : undefined} onClick={close}>{label}<ArrowUpRight className="pg-mobile-arrow" size={16} aria-hidden="true" /></Link>)}
        {menus(true)}
      </nav>
    </header>
  );
}

function MarketingHeader({ path }: { path: string }) {
  const projectsPage = path === "/tech-solutions" || path === "/contact";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const research = useRef<HTMLDetailsElement>(null);
  const researchLinks = [
    ["/market-research", "Market research"],
    ["/simulation-theatre", "Product simulation"],
    ["/human-research", "Customer interviews"],
  ];
  const closeMenus = () => {
    setOpen(false);
    if (research.current) research.current.open = false;
  };
  const links = (path === "/" ? pages : [["/", "Home"], ...pages]).map(([href, label]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      onClick={closeMenus}
    >
      <span>{label}</span><ArrowUpRight className="pg-mobile-arrow" size={16} aria-hidden="true" />
    </Link>
  ));
  return (
    <header
      className="pg-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          const desktopOpen = research.current?.open;
          closeMenus();
          if (desktopOpen) research.current?.querySelector("summary")?.focus();
          else if (open) toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
    >
      <div className="pg-navbar">
        <HomeLink onClick={closeMenus} />
        <nav className="pg-toplinks" aria-label="Main navigation">
          {links}
          {path === "/" && <details className="pg-research-menu" ref={research}>
            <summary>Research <ChevronDown size={14} aria-hidden="true" /></summary>
            <div>{researchLinks.map(([href, label]) =>
              <Link key={href} href={href} onClick={closeMenus}>{label}</Link>
            )}</div>
          </details>}
        </nav>
        <div className="pg-accountlinks">
          <Link href="/sign-in" prefetch={false} className="pg-signin">
            Sign in
          </Link>
          {projectsPage ? <ProjectConversation compact messageHref="/contact?topic=project#contact-form" /> : <Link
            className="pg-navjoin"
            aria-label="Join workspace"
            prefetch={false}
            href="/join"
            onClick={closeMenus}
          >
            <span>Join<span className="pg-join-suffix"> workspace</span></span>
          </Link>}
          <button
            ref={toggle}
            className="pg-menu"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="pg-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="pg-mobile"
        aria-label="Mobile navigation"
        hidden={!open}
        className="pg-mobile"
      >
        {links}
        <Link href="/sign-in" prefetch={false} onClick={closeMenus}>Sign in</Link>
        {projectsPage && <Link href="/join" prefetch={false} onClick={closeMenus}>Join workspace</Link>}
      </nav>
    </header>
  );
}
