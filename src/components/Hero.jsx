import { useEffect, useState } from 'react';
import { hero, profile } from '../data/portfolio.js';
import { ArrowIcon, AwardIcon, BriefcaseIcon, CapIcon, DownloadIcon, GitHubIcon, LinkedInIcon, SparkleIcon } from './Icons.jsx';

const cardIcons = {
  projects: <BriefcaseIcon />,
  learning: <CapIcon />,
  communication: <SparkleIcon />,
  achievements: <AwardIcon />,
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    if (mq.matches) return undefined;
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % hero.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const openJourney = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.dispatchEvent(new CustomEvent('open-journey'));
  };

  return (
    <section className="hero hero-v2" id="home">
      <div className="hero-bg" aria-hidden="true">
        <span className="orb orb-a" /><span className="orb orb-b" /><span className="orb orb-c" />
        <span className="grid-lines" />
        <span className="hero-shape shape-ring" /><span className="hero-shape shape-square" />
        <span className="hero-shape shape-triangle" /><span className="hero-shape shape-plus" />
        <span className="hero-particles" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-welcome hero-reveal" style={{ '--d': '.05s' }}>{hero.welcome}</p>
          <span className="status-pill hero-badge hero-reveal" style={{ '--d': '.15s' }}>
            <span className="status-dot" /> {hero.badge}
          </span>
          <h1 className="hero-reveal" style={{ '--d': '.25s' }}>
            Hi, I&apos;m <span className="hero-name">{hero.name}.</span>
          </h1>
          <p className="hero-role hero-reveal" style={{ '--d': '.35s' }}>
            <span className="sr-only">{hero.roles.join(', ')}</span>
            <span aria-hidden="true" className="hero-role-window">
              <span key={reduced ? 'static' : roleIndex} className="hero-role-text">
                {reduced ? hero.roles.join(' · ') : hero.roles[roleIndex]}
              </span>
            </span>
          </p>
          <p className="hero-line hero-reveal" style={{ '--d': '.45s' }}>{hero.line}</p>
          <div className="hero-actions hero-reveal" style={{ '--d': '.55s' }}>
            <a className="btn btn-primary" href="#projects">Explore My Work <ArrowIcon /></a>
            <button type="button" className="btn btn-outline" onClick={openJourney}>Explore My Journey</button>
            <a className="btn btn-ghost" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Download Resume</a>
          </div>
          <div className="social-row hero-reveal" style={{ '--d': '.65s' }}>
            <a className="social-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Saradha on LinkedIn"><LinkedInIcon /> LinkedIn</a>
            <a className="social-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="Saradha on GitHub"><GitHubIcon /> GitHub</a>
          </div>
          <div className="hero-stats hero-reveal" style={{ '--d': '.75s' }}>
            {profile.stats.map((st) => (
              <div className="hero-stat" key={st.label}><strong>{st.value}</strong><small>{st.label}</small></div>
            ))}
          </div>
        </div>

        <div className="hero-visual hero-reveal" style={{ '--d': '.3s' }}>
          <div className="hero-photo-wrap">
            <div className="hero-photo-card">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="1000" height="1000" fetchPriority="high" decoding="async" />
              <div className="hero-photo-meta">
                <strong>{profile.name}</strong>
                <span>{profile.location}</span>
              </div>
            </div>
            {hero.floatingCards.map((card, i) => (
              <div className={`hero-float-card float-${i + 1}`} key={card.title}>
                <span className="hero-float-icon">{cardIcons[card.icon]}</span>
                <span><strong>{card.title}</strong><small>{card.text}</small></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll down to About section">
        <span className="hero-scroll-mouse"><span className="hero-scroll-dot" /></span>
        <small>Scroll</small>
      </a>
    </section>
  );
}
