import { projects } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <section className="section glass" id="projects">
      <SectionHeading eyebrow="Things I've built" title="Projects" />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 100}>
            <article className="project-card glass-inner">
              <span className="project-tag">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="chip-row">
                {project.tech.map((tech) => (
                  <span className="chip chip-small" key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
