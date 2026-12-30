import { profile, strengths } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { SparkleIcon } from './Icons.jsx';

export default function About() {
  return (
    <section className="section glass" id="about">
      <SectionHeading eyebrow="Hello, I'm Saradha" title="About Me" />
      {profile.summary.map((paragraph) => (
        <p className="body-text" key={paragraph.slice(0, 24)}>
          {paragraph}
        </p>
      ))}

      <h3 className="mini-heading">
        <SparkleIcon /> My Strengths
      </h3>
      <div className="chip-row">
        {strengths.map((strength, index) => (
          <Reveal key={strength} delay={index * 60}>
            <span className="chip chip-soft">{strength}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
