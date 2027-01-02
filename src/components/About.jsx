import { about, education, profile, strengths } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { CapIcon, SparkleIcon } from './Icons.jsx';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading eyebrow="About Me" title="A little about me" />
        <div className="about-editorial">
          <Reveal>
            <figure className="about-visual">
              <img src={about.image} alt={about.imageAlt} loading="lazy" />
              <figcaption className="about-visual-badge"><strong>{profile.name}</strong><span>{profile.role}</span></figcaption>
            </figure>
          </Reveal>
          <div className="about-copy">
            <Reveal>
              <p className="about-lead">{profile.summary[0]}</p>
              {profile.summary.slice(1).map((p) => <p className="body-text" key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mini-heading"><SparkleIcon /> My Interests</h3>
              <div className="chip-row">{about.interests.map((x) => <span className="chip chip-soft" key={x}>{x}</span>)}</div>
              <h3 className="mini-heading"><SparkleIcon /> My Strengths</h3>
              <div className="chip-row">{strengths.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
            </Reveal>
          </div>
        </div>
        <div className="about-cards">
          {about.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="card about-info-card">
                <span className="about-card-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.title}</h3><p>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="card about-education">
            <h3 className="mini-heading"><CapIcon /> Education</h3>
            <div className="edu-grid">
              {education.map((e) => (
                <article className="edu-item" key={e.title}>
                  <div className="timeline-top"><h4>{e.title}</h4><span className="period-pill">{e.period}</span></div>
                  <p className="place">{e.place}</p><p className="detail">{e.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
