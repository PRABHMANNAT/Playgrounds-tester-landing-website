import { techPolicyBase } from "./tech-policies";

export function getTechNavigation(path: string) {
  const isTechHome = path === "/tech-home";
  const isHome = isTechHome || (process.env.NODE_ENV === "development" && path === "/tech-solutions");
  const currentPage = path === "/tech-about" ? "/about" : path === "/projects" ? "/projects" : undefined;
  const isPolicy = path.startsWith(techPolicyBase + "/");

  if (!isHome && !currentPage && !isPolicy) return null;

  return { home: isTechHome ? "/" : "/tech-solutions", showHome: !isHome, currentPage };
}
