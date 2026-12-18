import { techPolicyBase } from "./tech-policies";

const techPages = new Map([
  ["/tech-about", "/about"],
  ["/tech-contact", "/contact"],
  ["/tech-schedule", "/contact"],
  ["/projects", "/projects"],
  ["/services", "/services"],
  ["/case-studies", "/case-studies"],
  ["/how-we-work", "/how-we-work"],
  ["/playground-tech-and-ai", "/playground-tech-and-ai"],
  ["/faqs", "/faqs"],
]);

export function getTechNavigation(path: string) {
  const isTechHome = path === "/tech-home";
  const isHome = isTechHome || (process.env.NODE_ENV === "development" && path === "/tech-solutions");
  const currentPage = path.startsWith("/industries/") || path.startsWith("/solutions/")
    ? path
    : techPages.get(path) ?? ["/services", "/case-studies"].find(base => path.startsWith(base + "/"));
  const isPolicy = path.startsWith(techPolicyBase + "/");

  if (!isHome && !currentPage && !isPolicy) return null;

  return { home: isTechHome ? "/" : "/tech-solutions", showHome: !isHome, currentPage };
}
