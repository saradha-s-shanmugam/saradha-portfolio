import { journey } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHeading eyebrow="My Journey" title="Professional Journey" />
        <ol className="journey">
          {journey.map((m, i) => (
            <Reveal key={`${m.title}-${m.period}`} delay={i * 60}>
              <li className="journey-item">
                <span className="journey-dot" aria-hidden="true" />
                <div className="card journey-card">
                  <span className="period-pill">{m.period}</span>
                  <h3>{m.title}</h3>
                  <p className="place">{m.place}</p>
                  <p className="detail">{m.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
