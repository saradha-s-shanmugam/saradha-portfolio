import { experience } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { BriefcaseIcon } from './Icons.jsx';

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Internship Experience" />
        <div className="experience-grid">
          {experience.map((job, i) => (
            <Reveal key={`${job.place}-${job.title}`} delay={i * 90}>
              <article className="card experience-card">
                <span className="card-icon"><BriefcaseIcon /></span>
                <h3>{job.title}</h3>
                <p className="place">{job.place}</p>
                <ul className="point-list">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
