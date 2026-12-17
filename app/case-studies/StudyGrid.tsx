"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Preview } from "./studies";
import { Screen } from "./Screen";
import styles from "./studies.module.css";

function slugify(label: string) {
  return label.toLowerCase().replaceAll(" ", "-");
}

export default function StudyGrid({ items, gallery = false }: { items: Preview[]; gallery?: boolean }) {
  const batch = gallery ? 8 : 9;
  const [limit, setLimit] = useState(batch);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const categories = ["All", ...new Set(items.map(item => item.category))];

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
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
  }, [items, batch]);

  function update(category: string, query: string, count = batch) {
    setLimit(count);
    setFilter(category);
    setSearch(query);
    const url = new URL(window.location.href);
    if (category === "all") url.searchParams.delete("industry");
    else url.searchParams.set("industry", category);
    if (count > batch) url.searchParams.set("page", String(count / batch));
    else url.searchParams.delete("page");
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const term = search.trim().toLowerCase();
  // The lead study is already visible above the library. Keep it searchable.
  const list = !gallery && !term && filter === "all" ? [...items.slice(1), items[0]] : items;
  const visible = list.filter(({ name, category, title, summary, location }) =>
    (filter === "all" || slugify(category) === filter) &&
    [name, title, category, location, summary].join(" ").toLowerCase().includes(term));
  const heading = gallery ? "All projects" : "All case studies";
  const label = gallery ? "Search projects" : "Search case studies";

  return (
    <section id="all-projects" className={styles.collection} aria-labelledby="collection-title">
      <header className={styles.toolbar}>
        <h2 id="collection-title">{heading} <sup aria-live="polite">{visible.length}</sup></h2>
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
      <p className={styles.note}>Screens and workflows are illustrated reconstructions.</p>
      {!visible.length && (
        <div className={styles.empty}>
          <h3>No matches for this search</h3>
          <button className={styles.action} onClick={() => update("all", "")}>Clear filters</button>
        </div>
      )}
      <div className={gallery ? styles.gallery : styles.grid}>
        {visible.map((item, index) => (
          <article key={item.slug} className={index >= limit ? styles.later : undefined}>
            <Link className={styles.card} href={`/case-studies/${item.slug}`} prefetch={false}>
              <Screen item={item} sizes={gallery ? "(max-width: 680px) 94vw, 600px" : "(max-width: 680px) 94vw, (max-width: 1000px) 46vw, 400px"} />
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
