"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import type { Preview } from "./studies";
import { Screen } from "./Screen";
import styles from "./studies.module.css";

function slugify(label: string) {
  return label.toLowerCase().replaceAll(" ", "-");
}

export default function StudyGrid({ items, gallery = false }: { items: Preview[]; gallery?: boolean }) {
  const batch = 8;
  const [limit, setLimit] = useState(batch);
  const [filter, setFilter] = useState("all");
  const [market, setMarket] = useState("all-work");
  const [search, setSearch] = useState("");
  const categories = ["All", ...new Set(items.map(item => item.category))];

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      const audience = params.get("market");
      setMarket(!gallery && audience && items.some(item => slugify(item.market) === audience) ? audience : "all-work");
      const category = params.get("industry");
      setFilter(category && items.some(item => slugify(item.category) === category) ? category : "all");
      setSearch(params.get("q") ?? "");
      const page = Number(params.get("page"));
      setLimit(Number.isInteger(page) && page > 0 ? batch * page : batch);
    }
    const frame = requestAnimationFrame(restore);
    window.addEventListener("popstate", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", restore);
    };
  }, [items, batch, gallery]);

  function update(category: string, query: string, count = batch, audience = market) {
    setMarket(audience);
    setLimit(count);
    setFilter(category);
    setSearch(query);
    const url = new URL(window.location.href);
    if (audience === "all-work") url.searchParams.delete("market");
    else url.searchParams.set("market", audience);
    if (category === "all") url.searchParams.delete("industry");
    else url.searchParams.set("industry", category);
    if (count > batch) url.searchParams.set("page", String(count / batch));
    else url.searchParams.delete("page");
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const term = search.trim().toLowerCase();
  const visible = items.filter(({ name, category, title, summary, location, market: audience }) =>
    (market === "all-work" || slugify(audience) === market) &&
    (filter === "all" || slugify(category) === filter) &&
    [name, title, category, location, summary].join(" ").toLowerCase().includes(term));
  const heading = gallery ? "All projects" : "Selected projects";
  const label = gallery ? "Search projects" : "Search case studies";

  return (
    <section id="all-projects" className={styles.collection} aria-labelledby="collection-title">
      {!gallery && (
        <div className={styles.sectionTitle}>
          <h2 id="collection-title">{heading}</h2>
          <p>Each preview comes from a public website. The case studies illustrate how the workflows could be built and delivered.</p>
        </div>
      )}
      <header className={styles.toolbar}>
        {gallery ? <h2 id="collection-title">{heading} <sup aria-live="polite">{visible.length}</sup></h2> :
          <span className={styles.note} aria-live="polite">{visible.length} illustrated {visible.length === 1 ? "case study" : "case studies"}</span>}
        {!gallery && (
          <label className={styles.market}>
            <select aria-label="Filter by market" value={market}
              onChange={event => update(filter, search, batch, event.target.value)}>
              <option value="all-work">All markets</option>
              <option value="enterprise">Enterprise</option>
              <option value="growing-businesses">Growing Businesses</option>
              <option value="startups">Startups</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
        )}
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <span>Search</span>
          <input type="search" value={search} aria-label={label}
            onChange={event => update(filter, event.target.value)} />
        </label>
      </header>
      <div className={styles.filters} role="group" aria-label="Filter by category">
        {categories.map(category => (
          <button type="button" key={category} aria-pressed={filter === slugify(category)}
            onClick={() => update(slugify(category), search)}>{category}</button>
        ))}
      </div>
      {gallery && <p className={styles.note}>Screens and workflows are illustrated reconstructions.</p>}
      {!visible.length && (
        <div className={styles.empty}>
          <h3>No matches for this search</h3>
          <button className={styles.action} onClick={() => update("all", "", batch, "all-work")}>Clear filters</button>
        </div>
      )}
      <div className={gallery ? styles.gallery : styles.folders}>
        {visible.map((item, index) => (
          <article key={item.slug} className={index >= limit ? styles.later : undefined}>
            <Link className={styles.card} href={`/case-studies/${item.slug}`} prefetch={false}>
              {gallery ? (
                <Screen item={item} sizes="(max-width: 680px) 94vw, (max-width: 1280px) 44vw, 600px" />
              ) : (
                <div className={styles.screen}>
                  <Image src={`/tech-solutions/covers/${item.slug}.webp`} width={1320} height={880} alt="" unoptimized />
                </div>
              )}
              <div className={styles.meta}>{gallery ? item.category : item.name}<i />{gallery ? item.location : item.category}</div>
              <div className={styles.cardTitle}>
                <h3>{gallery ? item.name : item.title}</h3>
                <ArrowUpRight size={21} aria-hidden="true" />
              </div>
              <p>{gallery ? item.title : item.summary}</p>
            </Link>
          </article>
        ))}
      </div>
      {visible.length > limit && (
        <button type="button" className={`${styles.action} ${styles.load}`}
          onClick={() => {
            update(filter, search, limit + batch);
            requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(
              `#all-projects article:nth-child(${limit + 1}) a`)?.focus());
          }}>
          Show more {gallery ? "projects" : "studies"} · {limit} of {visible.length}
        </button>
      )}
    </section>
  );
}
