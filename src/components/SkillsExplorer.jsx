import { useState } from 'react';
import { skillCategories } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function SkillsExplorer() {
  const [catId, setCatId] = useState(skillCategories[0].id);
  const cat = skillCategories.find((c) => c.id === catId);
  const [skillName, setSkillName] = useState(cat.skills[0].name);
  const skill = cat.skills.find((x) => x.name === skillName) || cat.skills[0];

  const pickCat = (c) => { setCatId(c.id); setSkillName(c.skills[0].name); };

  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="Interactive Skills Explorer" />
        <p className="section-intro">These are skills I have explored and am learning — basics and practical project experience, not advanced expertise. Choose a category, then click any skill to see where I have used it.</p>
        <Reveal>
          <div className="skills-explorer card">
            <div className="skill-cats" role="tablist" aria-label="Skill categories">
              {skillCategories.map((c) => (
                <button key={c.id} role="tab" aria-selected={c.id === catId} className={`skill-cat${c.id === catId ? ' is-active' : ''}`} onClick={() => pickCat(c)}>{c.title}</button>
              ))}
            </div>
            <div className="skill-tags">
              {cat.skills.map((x) => (
                <button key={x.name} aria-pressed={x.name === skill.name} className={`skill-tag${x.name === skill.name ? ' is-active' : ''}`} onClick={() => setSkillName(x.name)}>{x.name}</button>
              ))}
            </div>
            <article className="skill-detail" key={skill.name} aria-live="polite">
              <h3>{skill.name}</h3>
              <dl>
                <div><dt>What I have explored</dt><dd>{skill.know}</dd></div>
                <div><dt>Where I have used it</dt><dd>{skill.used}</dd></div>
                <div><dt>Related projects / coursework</dt><dd>{skill.related}</dd></div>
                <div><dt>Practical experience</dt><dd>{skill.experience}</dd></div>
              </dl>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
