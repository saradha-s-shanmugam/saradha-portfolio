import { useEffect, useState } from 'react';
import { achievementFilters, certifications } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { AwardIcon } from './Icons.jsx';

export default function Achievements() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const shown = certifications.filter((c) => filter === 'All' || c.category === filter);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);

  return (
    <section className="section section-alt" id="achievements">
      <div className="container">
        <SectionHeading eyebrow="Achievements" title="Achievements & Certifications" />
        <div className="filter-row" role="group" aria-label="Filter achievements">
          {achievementFilters.map((f) => (
            <button key={f} aria-pressed={filter === f} className={`filter-btn${filter === f ? ' is-active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="cert-grid">
          {shown.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <button className="cert-card card" onClick={() => setActive(c)} aria-label={`View larger preview of ${c.title}`}>
                <span className="cert-visual" role="img" aria-label={`Decorative certificate visual for ${c.title}`}><AwardIcon /></span>
                <span className="cert-kind">{c.category}</span>
                <span className="cert-title">{c.title}</span>
                {c.issuer && <span className="place">{c.issuer}</span>}
                <span className="detail">{c.issued}{c.score && <span className="score-pill">Score: {c.score}</span>}</span>
              </button>
            </Reveal>
          ))}
        </div>
        {shown.length === 0 && <p className="section-intro">No items in this category yet.</p>}
      </div>

      {active && (
        <div className="modal-backdrop" onClick={() => setActive(null)}>
          <div className="modal modal-cert" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close preview" onClick={() => setActive(null)} autoFocus>×</button>
            <div className="cert-preview" role="img" aria-label={`Certificate preview placeholder for ${active.title}`}>
              <AwardIcon />
              <span className="cert-kind">{active.category}</span>
              <h3>{active.title}</h3>
              {active.issuer && <p className="place">{active.issuer}</p>}
              <p className="detail">{active.issued}{active.score && <span className="score-pill">Score: {active.score}</span>}</p>
              <p className="muted-note">Certificate image will be added here.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
