import { exploring } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { SparkleIcon } from './Icons.jsx';

export default function Exploring() {
  return (
    <section className="section" id="exploring">
      <div className="container">
        <SectionHeading eyebrow="Currently Learning" title="What I'm Exploring Right Now" />
        <p className="section-intro">Honest, in-progress learning — not finished expertise.</p>
        <div className="exploring-grid">
          {exploring.map((x, i) => (
            <Reveal key={x.title} delay={i * 70}>
              <article className="card exploring-card">
                <span className="card-icon"><SparkleIcon /></span>
                <span className="period-pill">{x.status}</span>
                <h3>{x.title}</h3>
                <p className="detail">{x.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
