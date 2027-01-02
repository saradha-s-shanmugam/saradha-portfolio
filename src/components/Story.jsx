import { useEffect, useRef, useState } from 'react';
import { profile, story } from '../data/portfolio.js';

// "Beyond the Resume" story section: six chapters with a sticky chapter
// pill bar, an animated connecting line, and scroll-reveal per chapter.
// Chapters are visible by default; the hidden reveal state is only applied
// once JS confirms IntersectionObserver is available and the visitor has
// not asked for reduced motion, so content is never stuck hidden.
export default function Story() {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [journeyClosing, setJourneyClosing] = useState(false);
  const [activeId, setActiveId] = useState(story.chapters[0].id);
  const heroRef = useRef(null);
  const exploreBtnRef = useRef(null);
  const [animReady, setAnimReady] = useState(false);
  const chapterRefs = useRef([]);
  const chaptersRef = useRef(null);

  useEffect(() => {
    if (!journeyOpen) return undefined;
    const chapters = chapterRefs.current.filter(Boolean);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      chapters.forEach((el) => el.classList.add('is-visible'));
      if (chaptersRef.current) {
        chaptersRef.current.style.setProperty('--story-progress', '1');
      }
      return undefined;
    }

    setAnimReady(true);

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    chapters.forEach((el) => revealObserver.observe(el));

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );
    chapters.forEach((el) => activeObserver.observe(el));

    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const wrap = chaptersRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.55 - rect.top) / rect.height),
      );
      wrap.style.setProperty('--story-progress', String(progress));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [journeyOpen]);

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const openJourney = () => {
    setJourneyClosing(false);
    setJourneyOpen(true);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById(story.chapters[0].id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }, reducedMotion() ? 0 : 120);
    });
  };
  useEffect(() => {
    const onOpen = () => openJourney();
    window.addEventListener('open-journey', onOpen);
    return () => window.removeEventListener('open-journey', onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeJourney = () => {
    const finish = () => {
      setJourneyOpen(false);
      setJourneyClosing(false);
      window.requestAnimationFrame(() => {
        heroRef.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
        exploreBtnRef.current?.focus({ preventScroll: true });
      });
    };
    if (reducedMotion()) { finish(); return; }
    setJourneyClosing(true);
    heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(finish, 480);
  };

  return (
    <section className={`section story${animReady ? ' story-anim' : ''}`} id="story">
      <span className="story-orb story-orb-a" aria-hidden="true" />
      <span className="story-orb story-orb-b" aria-hidden="true" />
      <span className="story-orb story-orb-c" aria-hidden="true" />
      <div className="container story-inner">
        <div className="story-hero" ref={heroRef}>
          <span className="eyebrow">{story.hero.eyebrow}</span>
          <h2>{story.hero.title}</h2>
          <p className="story-subtitle">{story.hero.subtitle}</p>
          <button type="button" ref={exploreBtnRef} className="btn btn-primary story-explore-btn" onClick={openJourney} aria-expanded={journeyOpen} aria-controls="story-journey">
            Explore My Journey <span aria-hidden="true">→</span>
          </button>
        </div>

        {journeyOpen && (<div id="story-journey" className={`story-journey${journeyClosing ? ' is-closing' : ' is-opening'}`}>
        <nav className="story-nav" aria-label="Story chapters">
          <ul className="story-pills">
            {story.chapters.map((chapter) => (
              <li key={chapter.id}>
                <a
                  className={`story-pill${activeId === chapter.id ? ' is-active' : ''}`}
                  href={`#${chapter.id}`}
                  aria-current={activeId === chapter.id ? 'true' : undefined}
                  aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
                >
                  {chapter.number}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="story-chapters" ref={chaptersRef}>
          {story.chapters.map((chapter, index) => (
            <article
              key={chapter.id}
              id={chapter.id}
              ref={(el) => { chapterRefs.current[index] = el; }}
              className={`story-chapter story-tint-${index % 3}${index % 2 === 1 ? ' is-reverse' : ''}`}
            >
              <span className="story-dot" aria-hidden="true" />
              <figure className={`story-media${chapter.images ? ' story-collage' : ''}`}>
                {chapter.images ? (
                  chapter.images.map((img) => (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  ))
                ) : (
                  <img
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={chapter.id === 'story-chapter-6' ? 'story-portrait' : undefined}
                  />
                )}
              </figure>
              <div className="story-copy">
                <span
                  className="story-number"
                  data-number={chapter.number}
                  aria-hidden="true"
                >
                  {chapter.number}
                </span>
                <p className="story-kicker">Chapter {chapter.number}</p>
                <h3>{chapter.title}</h3>
                <p className="story-intro">{chapter.intro}</p>
                <ul className="story-points">
                  {chapter.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {chapter.tags.map((tag) => (
                    <span className="chip chip-small" key={tag}>{tag}</span>
                  ))}
                </div>
                {chapter.links && (
                  <div className="story-links">
                    {chapter.links.map((link) => (
                      <a
                        key={link.href}
                        className="btn btn-outline btn-small"
                        href={link.href}
                        {...(link.external
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
                {chapter.id === 'story-chapter-6' && (
                  <div className="story-links">
                    <a className="btn btn-primary btn-small" href="#contact">
                      Let&rsquo;s Connect
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="story-ending">
          <p>{story.ending.line}</p>
          <div className="story-ending-actions">
            <a
              className="btn btn-primary"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              View Resume
            </a>
            <a className="btn btn-outline story-btn-light" href="#projects">
              Explore My Projects
            </a>
            <a className="btn btn-outline story-btn-light" href="#contact">
              Let&rsquo;s Connect
            </a>
          </div>
          <button type="button" className="btn btn-outline story-btn-light story-close-btn" onClick={closeJourney} aria-expanded={journeyOpen} aria-controls="story-journey">
            Close My Journey <span aria-hidden="true">↑</span>
          </button>
        </div>
        </div>)}
      </div>
    </section>
  );
}
