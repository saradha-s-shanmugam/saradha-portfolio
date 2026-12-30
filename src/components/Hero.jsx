import { hero, profile } from '../data/portfolio.js';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true"><span className="orb orb-a" /><span className="orb orb-b" /><span className="grid-lines" /></div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="status-pill"><span className="status-dot" /> Open to internship opportunities</span>
          <h1>{hero.greeting}</h1>
          <p className="hero-tagline">{hero.tagline}</p>
          <p className="hero-line">{hero.line}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View My Projects <ArrowIcon /></a>
            <a className="btn btn-outline" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Download Resume</a>
            <a className="btn btn-ghost" href="#contact">Let&apos;s Connect</a>
          </div>
          <div className="social-row">
            <a className="social-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="Saradha on GitHub"><GitHubIcon /> GitHub</a>
            <a className="social-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Saradha on LinkedIn"><LinkedInIcon /> LinkedIn</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-card">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="640" height="640" />
            <div className="hero-photo-meta">
              <strong>{profile.name}</strong>
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="hero-stats">
            {profile.stats.map((st) => (
              <div className="hero-stat" key={st.label}><strong>{st.value}</strong><small>{st.label}</small></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
