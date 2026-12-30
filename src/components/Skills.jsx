import { skillGroups } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section className="section glass" id="skills">
      <SectionHeading eyebrow="What I work with" title="Skills" />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80}>
            <article className="skill-card glass-inner">
              <h3>{group.title}</h3>
              <div className="chip-row">
                {group.skills.map((skill) => (
                  <span className="chip" key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
