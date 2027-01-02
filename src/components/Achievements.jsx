import { useCallback, useEffect, useRef, useState } from 'react';
import { achievementFilters, certifications } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

const paths = {
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',
  research: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
  hackathon: 'M13 2 4 14h6l-1 8 9-12h-6l1-8z',
  cloud: 'M7 18a4 4 0 1 1 .6-7.96A5.5 5.5 0 0 1 18.3 12 3.5 3.5 0 0 1 17.5 18H7z',
  board: 'M4 4h16v16H4zM4 9h16M9 9v11M15 9v7',
  book: 'M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2V4zM5 18a2 2 0 0 1 2-2h13',
  palette: 'M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2s-.6-1.6.4-2.4S17 16 18.5 15A9 9 0 0 0 12 3zM7.5 10h.01M12 7.5h.01M16.5 10h.01',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
};

function Visual({ item, large = false }) {
  return (
    <span className={`cert-visual theme-${item.theme}${large ? ' is-large' : ''}`} role="img" aria-label={`Certificate visual for ${item.title}`}>
      <span className="cert-pattern" aria-hidden="true" />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={paths[item.visual] || paths.trophy} />
      </svg>
      <span className="cert-seal" aria-hidden="true">{item.score || item.category.split(' ')[0]}</span>
    </span>
  );
}

export default function Achievements() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState(1);
  const [animKey, setAnimKey] = useState(0);
  const [active, setActive] = useState(null);
  const touchX = useRef(null);

  const shown = certifications.filter((c) => filter === 'All' || c.category === filter);
  const item = shown[Math.min(index, shown.length - 1)];

  const go = useCallback((delta) => {
    setDirection(delta >= 0 ? 1 : -1);
    setFlipped(false);
    setAnimKey((k) => k + 1);
    setIndex((i) => (i + delta + shown.length) % shown.length);
  }, [shown.length]);

  const chooseFilter = (f) => { setFilter(f); setIndex(0); setFlipped(false); setDirection(1); setAnimKey((k) => k + 1); };
  const jump = (i) => { setDirection(i >= index ? 1 : -1); setFlipped(false); setAnimKey((k) => k + 1); setIndex(i); };

  useEffect(() => {
    const onKey = (e) => {
      if (active) { if (e.key === 'Escape') setActive(null); return; }
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    if (active) document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, go]);

  if (!item) return null;

  return (
    <section className="section section-alt" id="achievements">
      <div className="container">
        <SectionHeading eyebrow="Achievements" title="Achievements & Certifications" />
        <p className="section-intro">A premium digital certificate gallery — tap a card to flip it, use the arrows or swipe to move through the collection.</p>
        <div className="filter-row" role="group" aria-label="Filter achievements">
          {achievementFilters.map((f) => (
            <button key={f} aria-pressed={filter === f} className={`filter-btn${filter === f ? ' is-active' : ''}`} onClick={() => chooseFilter(f)}>{f}</button>
          ))}
        </div>

        <Reveal>
          <div className="cert-stage">
            <button type="button" className="cert-arrow" aria-label="Previous certificate" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
            <div
              className="flip-scene"
              onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <div key={`${filter}-${animKey}`} className={`flip-enter ${direction > 0 ? 'from-right' : 'from-left'}`}>
                <div
                  className={`flip-card${flipped ? ' is-flipped' : ''}`}
                  role="button" tabIndex={0}
                  aria-label={`${item.title}. Activate to flip the certificate card.`}
                  aria-pressed={flipped}
                  onClick={() => setFlipped((v) => !v)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((v) => !v); } }}
                >
                  <div className="flip-face flip-front card" aria-hidden={flipped}>
                    <Visual item={item} large />
                    <span className="cert-kind">{item.category}</span>
                    <span className="cert-title cert-title-large">{item.title}</span>
                    {item.issuer && <span className="place">{item.issuer}</span>}
                    <span className="detail">{item.issued}{item.score && <span className="score-pill">Score: {item.score}</span>}</span>
                    <span className="flip-hint">Tap to flip ↻</span>
                  </div>
                  <div className="flip-face flip-back card" aria-hidden={!flipped}>
                    <span className="cert-kind">{item.category}</span>
                    <span className="cert-title">{item.title}</span>
                    <p className="body-text">{item.description}</p>
                    {item.date && <p className="detail"><strong>Date:</strong> {item.date}</p>}
                    <div className="chip-row">{item.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                    {item.link && (
                      <a className="btn btn-primary cert-link" href={item.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>View Certificate</a>
                    )}
                    <span className="flip-hint">Tap to flip back ↻</span>
                  </div>
                </div>
              </div>
            </div>
            <button type="button" className="cert-arrow" aria-label="Next certificate" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          </div>
        </Reveal>

        <div className="cert-controls">
          <span className="cert-counter" aria-live="polite">{index + 1} / {shown.length}</span>
          <div className="cert-dots" role="group" aria-label="Choose certificate">
            {shown.map((c, i) => (
              <button key={c.title} className={`cert-dot${i === index ? ' is-active' : ''}`} aria-label={`Show ${c.title}`} aria-current={i === index} onClick={() => jump(i)} />
            ))}
          </div>
          <button className="btn btn-outline" onClick={() => setFlipped((v) => !v)}>{flipped ? 'Show Front' : 'Flip Card'}</button>
          <button className="btn btn-primary" onClick={() => setActive(item)}>Enlarge</button>
        </div>

        <div className="cert-thumbs" role="group" aria-label="All certificates in this category">
          {shown.map((c, i) => (
            <button key={c.title} className={`cert-thumb${i === index ? ' is-active' : ''}`} onClick={() => jump(i)} aria-label={`Select ${c.title}`}>
              <Visual item={c} />
              <span>{c.title}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="modal-backdrop" onClick={() => setActive(null)}>
          <div className="modal modal-cert" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close preview" onClick={() => setActive(null)} autoFocus>×</button>
            <Visual item={active} large />
            <span className="cert-kind">{active.category}</span>
            <h3 className="modal-title">{active.title}</h3>
            {active.issuer && <p className="place">{active.issuer}</p>}
            <p className="detail">{active.issued}{active.score && <span className="score-pill">Score: {active.score}</span>}</p>
            <p className="body-text">{active.description}</p>
            {active.date && <p className="detail"><strong>Date:</strong> {active.date}</p>}
            <div className="chip-row">{active.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
            {active.link && <a className="btn btn-primary cert-link" href={active.link} target="_blank" rel="noreferrer">View Certificate</a>}
          </div>
        </div>
      )}
    </section>
  );
}
