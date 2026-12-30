import { useEffect, useState } from 'react';
import { projects } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { ArrowIcon, GitHubIcon } from './Icons.jsx';

const FIELDS = [
  ['problem', 'Problem Statement'], ['objective', 'Objective'], ['solution', 'Proposed Solution'],
  ['contribution', 'My Individual Contribution'], ['process', 'Implementation Process'],
  ['challenges', 'Challenges Faced'], ['learnings', 'Learning Outcomes'],
];

export function ProjectVisual({ project, large = false }) {
  return (
    <span className={`project-visual${large ? ' is-large' : ''}`}>
      <img src={project.image} alt={project.imageAlt} loading="lazy" />
      <span className="pv-shine" aria-hidden="true" />
      <span className="pv-tag">{project.tag}</span>
    </span>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading eyebrow="Projects" title="Featured Projects" />
        <p className="section-intro">Real academic and personal projects. Click a project for the full story behind it.</p>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="project-card card">
                <button
                  type="button"
                  className="project-image-btn"
                  onClick={() => setActive(p)}
                  aria-label={`View details of ${p.title}`}
                >
                  <ProjectVisual project={p} />
                </button>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p className="contribution"><strong>My contribution:</strong> {p.contribution}</p>
                <div className="chip-row">{p.tech.map((t) => <span className="chip chip-small" key={t}>{t}</span>)}</div>
                <div className="card-actions">
                  <button className="btn btn-primary btn-small" onClick={() => setActive(p)}>View Details <ArrowIcon /></button>
                  {p.github && <a className="btn btn-ghost btn-small" href={p.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>}
                  {p.demo && <a className="btn btn-ghost btn-small" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="modal-backdrop" onClick={() => setActive(null)}>
          <div className="modal modal-project" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close project details" onClick={() => setActive(null)} autoFocus>×</button>
            <ProjectVisual project={active} large />
            <h3 className="modal-title">{active.title}</h3>
            <p className="modal-desc">{active.description}</p>
            <div className="chip-row">{active.tech.map((t) => <span className="chip chip-small" key={t}>{t}</span>)}</div>
            {FIELDS.map(([key, label]) => (
              <div className="modal-field" key={key}><h4>{label}</h4><p>{active.details[key]}</p></div>
            ))}
            <div className="modal-field"><h4>Technologies Used</h4><p>{active.tech.join(', ')}</p></div>
            {(active.github || active.demo) && (
              <div className="card-actions">
                {active.github && <a className="btn btn-primary btn-small" href={active.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub Repository</a>}
                {active.demo && <a className="btn btn-outline btn-small" href={active.demo} target="_blank" rel="noreferrer">Live Demo</a>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
