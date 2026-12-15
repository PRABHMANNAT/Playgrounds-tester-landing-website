'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import recentWorkProjects from './work-projects.json';
import { projectWhatsAppUrl } from '@/lib/project-whatsapp';
import home from '@/app/validation.module.css';
import InternationalProjectsSection from './InternationalProjectsSection';
import { WorkGalleryImage } from './WorkGalleryImage';
import { workHeroImages } from './work-image-assets';

type ProjectFilter = {
  value: string;
  label: string;
  description: string;
  matches?: (category: string) => boolean;
};

const projectFilters: ProjectFilter[] = [
  { value: 'all', label: 'All projects', description: 'Show every direction' },
  {
    value: 'food',
    label: 'Cafés & food',
    description: 'Menus, coffee and culinary brands',
    matches: (category) => category.includes('Food'),
  },
  {
    value: 'travel',
    label: 'Travel & tourism',
    description: 'Journeys, routes and destinations',
    matches: (category) => category.includes('Travel'),
  },
  {
    value: 'hospitality',
    label: 'Hospitality & stays',
    description: 'Places designed to be experienced',
    matches: (category) =>
      category.includes('Hospitality') || category.includes('Leisure'),
  },
  {
    value: 'health',
    label: 'Health & wellbeing',
    description: 'Care, fitness and balanced living',
    matches: (category) => category.includes('Health'),
  },
  {
    value: 'fashion',
    label: 'Fashion & beauty',
    description: 'Collections, care and personal style',
    matches: (category) =>
      category.includes('Fashion') || category.includes('Beauty'),
  },
  {
    value: 'technology',
    label: 'Technology & innovation',
    description: 'Products, platforms and systems',
    matches: (category) =>
      category.includes('Technology') ||
      category.includes('Tech') ||
      category.includes('Logistics') ||
      category.includes('Automotive'),
  },
  {
    value: 'creative',
    label: 'Creative & culture',
    description: 'Studios, stories and visual identity',
    matches: (category) =>
      category.includes('Creative') || category.includes('Culture'),
  },
  {
    value: 'agriculture',
    label: 'Agriculture & sustainability',
    description: 'Growing smarter, more responsibly',
    matches: (category) => category.includes('Agriculture'),
  },
  {
    value: 'places',
    label: 'Property, home & events',
    description: 'Spaces, celebrations and places to live',
    matches: (category) =>
      category.includes('Property') ||
      category.includes('Home') ||
      category.includes('Weddings'),
  },
];

const projectLink = (projectTitle: string) =>
  projectWhatsAppUrl(
    `Hi Playground, I was exploring ${projectTitle} and would like to discuss a similar project for my business.`,
  );

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const value = params.get('industry');
      if (value && projectFilters.some((item) => item.value === value))
        setFilter(value);
      setSearch(params.get('q') || '');
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  function updateFilters(nextFilter: string, nextSearch: string) {
    setFilter(nextFilter);
    setSearch(nextSearch);
    const url = new URL(window.location.href);
    if (nextFilter && nextFilter !== 'all')
      url.searchParams.set('industry', nextFilter);
    else url.searchParams.delete('industry');
    if (nextSearch) url.searchParams.set('q', nextSearch);
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  }
  const [filterOpen, setFilterOpen] = useState(false);
  const [showScrollShortcut, setShowScrollShortcut] = useState(false);
  const [atInternationalEnd, setAtInternationalEnd] = useState(false);
  const filterMenu = useRef<HTMLDivElement>(null);
  const filterTrigger = useRef<HTMLButtonElement>(null);
  const allProjectsRef = useRef<HTMLDivElement>(null);
  const internationalProjectsRef = useRef<HTMLDivElement>(null);
  const internationalEndRef = useRef<HTMLDivElement>(null);
  const activeFilter = projectFilters.find((item) => item.value === filter && filter !== 'all');
  const filterMatches = activeFilter?.matches;
  const visibleProjects = recentWorkProjects.filter(
    (project) =>
      (!filterMatches || filterMatches(project.category)) &&
      `${project.title} ${project.category} ${project.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!filterOpen) return;

    const closeFilter = (event: MouseEvent) => {
      if (!filterMenu.current?.contains(event.target as Node))
        setFilterOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setFilterOpen(false);
      filterTrigger.current?.focus();
    };

    document.addEventListener('mousedown', closeFilter);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeFilter);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [filterOpen]);

  useEffect(() => {
    const updateScrollShortcut = () => {
      const allProjectsTop =
        allProjectsRef.current?.getBoundingClientRect().top;
      const internationalEndTop =
        internationalEndRef.current?.getBoundingClientRect().top;
      if (allProjectsTop === undefined || internationalEndTop === undefined)
        return;

      setShowScrollShortcut(allProjectsTop <= window.innerHeight * 0.72);
      setAtInternationalEnd(internationalEndTop <= window.innerHeight * 0.78);
    };

    updateScrollShortcut();
    window.addEventListener('scroll', updateScrollShortcut, { passive: true });
    window.addEventListener('resize', updateScrollShortcut);
    return () => {
      window.removeEventListener('scroll', updateScrollShortcut);
      window.removeEventListener('resize', updateScrollShortcut);
    };
  }, []);

  const navigateProjects = () => {
    const destination = atInternationalEnd
      ? allProjectsRef.current
      : internationalProjectsRef.current;
    destination?.scrollIntoView({ block: 'start' });
  };

  return (
    <main id="main" className={`${home.page} tech-work`}>
        <section className="projects-hero">
          <picture>
            <source media="(max-width: 700px)" type="image/avif" srcSet={workHeroImages.mobile} sizes="calc(100vw - 24px)" />
            <source media="(max-width: 700px)" type="image/webp" srcSet={workHeroImages.mobileFallback} />
            <source type="image/avif" srcSet={workHeroImages.desktop} sizes="(max-width: 1836px) calc(100vw - 36px), 1800px" />
            <Image
              className="work-hero-image"
              src="/tech-solutions/webstell/work/field-at-dusk.webp"
              alt=""
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="projects-hero-inner wrap">
            <h1>Clear design for complex systems.</h1>
            <p>We build POS, CRM and custom software for complex operations, with role-based access and data protection built in from the start.</p>
            <a className="work-hero-link" href="#all-projects">Explore our work <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section
          className="projects-list wrap"
          aria-labelledby="all-projects-title"
        >
          <div
            id="all-projects"
            className="project-discovery"
            ref={allProjectsRef}
            data-clouds-active={showScrollShortcut}
          >
            <div className="project-clouds" aria-hidden="true" />
            <h2 id="all-projects-title">All projects.</h2>
            <p className="project-provenance">
              See how Playground approaches everything from checkout and booking to CRM, inventory and logistics.
              This gallery shows design concepts. Contributions to live projects are credited below.
            </p>
            <div className="project-toolbar">
              <div className="project-search">
                <Search size={21} aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search projects"
                  value={search}
                  onChange={(event) => updateFilters(filter, event.target.value)}
                  placeholder="Search projects"
                />
              </div>
              <div
                className={`project-filter${filterOpen ? ' is-open' : ''}`}
                ref={filterMenu}
              >
                <button
                  ref={filterTrigger}
                  type="button"
                  className="project-filter-trigger"
                  onClick={() => setFilterOpen((isOpen) => !isOpen)}
                  aria-expanded={filterOpen}
                  aria-controls="project-filter-menu"
                >
                  <span>{activeFilter?.label ?? 'Filter projects'}</span>
                  <span className="project-filter-chevron" aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="m4 6 4 4 4-4" />
                    </svg>
                  </span>
                </button>
                {filterOpen && (
                  <div
                    className="project-filter-menu"
                    id="project-filter-menu"
                    aria-label="Project industries"
                  >
                    {projectFilters.map((item) => (
                      <button
                        type="button"
                        key={item.value}
                        aria-pressed={filter === item.value}
                        className={`project-filter-option${filter === item.value ? ' is-selected' : ''}`}
                        onClick={() => {
                          updateFilters(item.value, search);
                          setFilterOpen(false);
                          requestAnimationFrame(() =>
                            filterTrigger.current?.focus(),
                          );
                        }}
                      >
                        <span>
                          <strong>{item.label}</strong>
                          <small>{item.description}</small>
                        </span>
                        <span className="project-filter-check" aria-hidden="true">
                          {filter === item.value ? '✓' : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {(search || filter !== 'all') && (
                <button className="project-clear" type="button" onClick={() => updateFilters('all', '')}>
                  Clear filters
                </button>
              )}
            </div>
            <span className="project-results-status" role="status">
              {visibleProjects.length} matching {visibleProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
          {visibleProjects.length === 0 && (
            <div className="project-empty">
              <h3>No matching directions yet.</h3>
              <p>Try a broader search, or tell us what you have in mind.</p>
              <Link href="/tech-solutions#project">Discuss your project ↗</Link>
            </div>
          )}
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project" key={project.id}>
                <Link
                  className="project-preview"
                  href={projectLink(project.title)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ask Playground about ${project.title}`}
                >
                  <div className="project-image">
                    <WorkGalleryImage
                      asset={project.asset}
                      alt={`${project.title} design preview`}
                      sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1600px) calc(42.5vw - 15px), 665px"
                    />
                    <span className="project-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </Link>
                <div className="project-title-row">
                  <h3>
                    <Link
                      className="project-title-link"
                      href={projectLink(project.title)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.title}
                    </Link>
                  </h3>
                </div>
                <p className="project-description">{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div
          id="international-projects"
          className="international-projects-anchor"
          ref={internationalProjectsRef}
        >
          <InternationalProjectsSection />
        </div>
        <div ref={internationalEndRef} aria-hidden="true" />
      {showScrollShortcut && (
        <button
          type="button"
          className={`project-scroll-shortcut${atInternationalEnd ? ' is-up' : ''}`}
          onClick={navigateProjects}
          aria-label={
            atInternationalEnd
              ? 'Back to the beginning of all projects'
              : 'Jump to international projects'
          }
          data-label={
            atInternationalEnd
              ? 'Back to all projects'
              : 'International projects'
          }
        >
          {atInternationalEnd ? (
            <ArrowUp aria-hidden="true" />
          ) : (
            <ArrowDown aria-hidden="true" />
          )}
        </button>
      )}
    </main>
  );
}
