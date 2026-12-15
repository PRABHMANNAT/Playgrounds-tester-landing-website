import Link from 'next/link';
import { WorkGalleryImage } from './WorkGalleryImage';

const internationalProjects = [
  { number: '01', title: 'Pear', location: 'Oslo, Norway', description: 'A growth-focused digital platform bringing search, custom software and commercial clarity into one confident customer journey.', image: 'work/pear.webp', url: 'https://pear.no/', tone: 'pear' },
  { number: '02', title: 'Araku Coffee', location: 'India / Global', description: 'A rich e-commerce experience connecting premium coffee, regenerative farming and the people behind every cup.', image: 'work/araku-coffee.webp', url: 'https://www.arakucoffee.in/', tone: 'araku' },
  { number: '03', title: 'Eclipse Space', location: 'United States / Global', description: 'A clear product experience that makes sophisticated space infrastructure easier for global partners to understand and act on.', image: 'work/eclipse-space-orbit.webp', url: 'https://www.eclipse.space/', tone: 'eclipse' },
];

export default function InternationalProjectsSection() {
  return (
      <section className="case-studies case-studies-international" aria-labelledby="case-studies-title">
        <div className="case-studies-heading wrap">
          <span className="case-badge"><span aria-hidden="true">✦</span> International projects</span>
          <h2 id="case-studies-title">Digital experiences<br />built worldwide.</h2>
          <p>WEBSTELL team members have contributed to these digital experiences as part of international partner and client teams.</p>
        </div>
        <div className="case-grid wrap">
          {internationalProjects.map((project, index) => (
            <article className={`case-card case-card-${index + 1} case-tone-${project.tone}`} key={project.title}>
              <div className="case-copy">
                <div className="case-meta-row"><span className="case-index">{project.number}</span><span className="case-location">{project.location}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a className="case-project-link" href={project.url} target="_blank" rel="noreferrer">View project <span aria-hidden="true">→</span></a>
              </div>
              <a className="case-visual" href={project.url} target="_blank" rel="noreferrer" aria-label={`View the ${project.title} project`}>
                <WorkGalleryImage asset={project.image} alt={`${project.title} project preview`} sizes="(max-width: 760px) calc(100vw - 66px), (max-width: 1600px) calc(58.65vw - 65px), 875px" />
                <span className="case-visual-open" aria-hidden="true"><b>View project</b><i>↗</i></span>
              </a>
            </article>
          ))}
        </div>
        <div className="case-action">
          <Link href="/tech-solutions#project">
            Discuss your project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
  );
}
