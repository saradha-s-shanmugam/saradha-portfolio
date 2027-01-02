import { certifications, education, experience, profile, projects, recruiter, skillCategories } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

export default function RecruiterCorner() {
  const tech = skillCategories.filter((c) => c.id !== 'professional').flatMap((c) => c.skills.map((x) => x.name));
  const professional = skillCategories.find((c) => c.id === 'professional').skills.map((x) => x.name);
  return (
    <section className="section recruiter" id="recruiter">
      <div className="container">
        <SectionHeading eyebrow="Recruiter Corner" title="Everything You Need to Know" />
        <p className="section-intro">A 30–60 second scan of my profile for placement recruiters.</p>
        <Reveal>
          <div className="recruiter-grid">
            <article className="card recruiter-card r-profile">
              <div className="recruiter-head">
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="1000" height="1000" loading="lazy" decoding="async" />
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
            <article className="card recruiter-card r-education">
              <h3 className="mini-heading">Education</h3>
              {education.map((e) => <p className="detail" key={e.title}><strong>{e.title}</strong><br />{e.place} · {e.period}<br />{e.detail}</p>)}
              <h3 className="mini-heading">Internships</h3>
              <ul className="point-list">{experience.map((j) => <li key={`${j.place}-${j.title}`}>{j.title} — {j.place}</li>)}</ul>
            </article>
            <article className="card recruiter-card r-skills">
              <h3 className="mini-heading">Technical Skills Explored</h3>
              <div className="chip-row">{tech.map((t) => <span className="chip chip-small" key={t}>{t}</span>)}</div>
              <h3 className="mini-heading">Professional Skills</h3>
              <div className="chip-row">{professional.map((t) => <span className="chip chip-small chip-soft" key={t}>{t}</span>)}</div>
            </article>
            <article className="card recruiter-card r-projects">
              <h3 className="mini-heading">Featured Projects</h3>
              <ul className="point-list">{projects.map((p) => <li key={p.title}><strong>{p.title}</strong> — {p.tech.join(', ')}<br /><span className="detail">{p.contribution}</span></li>)}</ul>
            </article>
            <article className="card recruiter-card r-achievements">
              <h3 className="mini-heading">Achievements &amp; Certifications</h3>
              <ul className="point-list recruiter-cert-list">{certifications.map((c) => <li key={c.title}>{c.title}{c.score ? ` (${c.score})` : ''}</li>)}</ul>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
