import { experience } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { BriefcaseIcon } from './Icons.jsx';

export default function Experience() {
  return (
    <section className="section glass" id="experience">
      <SectionHeading eyebrow="Where I've worked" title="Experience" />
      {experience.map((job) => (
        <Reveal key={job.title}>
          <article className="timeline-item">
            <span className="timeline-icon"><BriefcaseIcon /></span>
            <div>
              <h3>{job.title}</h3>
              <p className="place">{job.place}</p>
              <ul className="point-list">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
