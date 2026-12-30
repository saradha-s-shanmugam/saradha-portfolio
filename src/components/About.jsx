import { education, profile, strengths } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { CapIcon, SparkleIcon } from './Icons.jsx';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading eyebrow="About" title="A little about me" />
        <div className="about-grid">
          <Reveal>
            <div className="card">
              {profile.summary.map((p) => <p className="body-text" key={p.slice(0, 24)}>{p}</p>)}
              <h3 className="mini-heading"><SparkleIcon /> My Strengths</h3>
              <div className="chip-row">{strengths.map((x) => <span className="chip chip-soft" key={x}>{x}</span>)}</div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card">
              <h3 className="mini-heading"><CapIcon /> Education</h3>
              {education.map((e) => (
                <article className="edu-item" key={e.title}>
                  <div className="timeline-top"><h4>{e.title}</h4><span className="period-pill">{e.period}</span></div>
                  <p className="place">{e.place}</p>
                  <p className="detail">{e.detail}</p>
                </article>
              ))}
              <div className="chip-row">{profile.highlights.map((h) => <span className="chip" key={h}>{h}</span>)}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
