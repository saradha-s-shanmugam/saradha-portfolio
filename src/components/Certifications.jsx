import { certifications } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { AwardIcon } from './Icons.jsx';

export default function Certifications() {
  return (
    <section className="section glass" id="certifications">
      <SectionHeading
        eyebrow="Learning & recognition"
        title="Certifications & Achievements"
      />
      <div className="cert-list">
        {certifications.map((cert, index) => (
          <Reveal key={cert.title} delay={index * 80}>
            <article className="cert-card glass-inner">
              <span className="cert-icon"><AwardIcon /></span>
              <div>
                <span className="cert-kind">{cert.kind}</span>
                <h3>{cert.title}</h3>
                {cert.issuer && <p className="place">{cert.issuer}</p>}
                <p className="detail">
                  {cert.issued}
                  {cert.score && (
                    <span className="score-pill">Score: {cert.score}</span>
                  )}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
