import { experience } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section className="section section-alt experience-section" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Internship Experience" />
        <p className="section-intro">Learning beyond the classroom — technical tasks, teamwork, communication and event coordination.</p>
        <div className="exp-timeline">
          {experience.map((job, i) => (
            <Reveal key={`${job.place}-${job.title}`} delay={i * 90}>
              <article className={`exp-item${i % 2 ? ' is-right' : ''}`}>
                <span className="exp-dot" aria-hidden="true" />
                <div className="card exp-card">
                  <div className="exp-head">
                    <span className="exp-monogram" aria-hidden="true">{job.place.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}</span>
                    <div><h3>{job.title}</h3><p className="place">{job.place}</p></div>
                  </div>
                  <ul className="point-list">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  {job.learning && <p className="exp-learning"><strong>What I am learning:</strong> {job.learning}</p>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
