import { education } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { CapIcon } from './Icons.jsx';

export default function Education() {
  return (
    <section className="section glass" id="education">
      <SectionHeading eyebrow="My journey" title="Education" />
      <div className="timeline">
        {education.map((item, index) => (
          <Reveal key={item.title} delay={index * 100}>
            <article className="timeline-item">
              <span className="timeline-icon"><CapIcon /></span>
              <div>
                <div className="timeline-top">
                  <h3>{item.title}</h3>
                  <span className="period-pill">{item.period}</span>
                </div>
                <p className="place">{item.place}</p>
                <p className="detail">{item.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
