import { certifications, education, experience, profile, projects, recruiter, skillCategories, strengths } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

export default function RecruiterCorner() {
  const tech = skillCategories.filter((c) => c.id !== 'professional').flatMap((c) => c.skills.map((x) => x.name));
  return (
    <section className="section recruiter" id="recruiter">
      <div className="container">
        <SectionHeading eyebrow="Recruiter Corner" title="Everything You Need to Know" />
        <p className="section-intro">A 30–60 second scan of my profile for placement recruiters.</p>
        <Reveal>
          <div className="recruiter-grid">
            <article className="card recruiter-main">
              <div className="recruiter-head">
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="640" height="640" />
                <div><h3>{profile.name}</h3><p className="place">{profile.role}</p><p className="detail">{profile.location}</p></div>
              </div>
              <p className="body-text">{recruiter.summary}</p>
              <div className="card-actions">
                <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">View My Resume</a>
                <a className="btn btn-outline" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Download</a>
              </div>
              <div className="social-row">
                <a className="social-btn" href={`mailto:${profile.email}`}><MailIcon /> {profile.email}</a>
                <a className="social-btn" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
                <a className="social-btn" href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
              </div>
            </article>
            <article className="card">
              <h3 className="mini-heading">Education</h3>
              {education.map((e) => <p className="detail" key={e.title}><strong>{e.title}</strong><br />{e.place} · {e.period}<br />{e.detail}</p>)}
              <h3 className="mini-heading">Internships</h3>
              <ul className="point-list">{experience.map((j) => <li key={`${j.place}-${j.title}`}>{j.title} — {j.place}</li>)}</ul>
            </article>
            <article className="card">
              <h3 className="mini-heading">Technical Skills</h3>
              <div className="chip-row">{tech.map((t) => <span className="chip chip-small" key={t}>{t}</span>)}</div>
              <h3 className="mini-heading">Professional Skills</h3>
              <div className="chip-row">{strengths.map((t) => <span className="chip chip-small chip-soft" key={t}>{t}</span>)}</div>
            </article>
            <article className="card">
              <h3 className="mini-heading">Featured Projects</h3>
              <ul className="point-list">{projects.map((p) => <li key={p.title}><strong>{p.title}</strong> — {p.tech.join(', ')}</li>)}</ul>
              <h3 className="mini-heading">Achievements & Certifications</h3>
              <ul className="point-list">{certifications.slice(0, 6).map((c) => <li key={c.title}>{c.title}{c.score ? ` (${c.score})` : ''}</li>)}</ul>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
