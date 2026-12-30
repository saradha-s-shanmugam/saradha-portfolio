import { profile } from '../data/portfolio.js';
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  DownloadIcon,
  LinkedInIcon,
  GitHubIcon,
} from './Icons.jsx';

// The vCard-style profile sidebar: photo, name, role, highlights, stats
// and contact details. It stays fixed (sticky) on desktop while the
// sections scroll beside it, and centres as one card on phones.
export default function ProfileCard() {
  return (
    <aside className="profile-card glass" id="home">
      <div className="avatar">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="640"
          height="640"
        />
      </div>

      <h1>{profile.name}</h1>
      <p className="profile-role">{profile.role}</p>
      <p className="profile-headline">{profile.headline}</p>

      <div className="chip-row profile-chips">
        {profile.highlights.map((item) => (
          <span className="chip chip-small" key={item}>
            {item}
          </span>
        ))}
      </div>

      <span className="status-pill">
        <span className="status-dot" /> Open to internship opportunities
      </span>

      <div className="profile-stats">
        {profile.stats.map((stat) => (
          <div className="profile-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <small>{stat.label}</small>
          </div>
        ))}
      </div>

      <div className="profile-divider" />

      <ul className="profile-details">
        <li>
          <span className="detail-icon"><PhoneIcon /></span>
          <span>
            <small>Phone</small>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </span>
        </li>
        <li>
          <span className="detail-icon"><MailIcon /></span>
          <span>
            <small>Email</small>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
        </li>
        <li>
          <span className="detail-icon"><PinIcon /></span>
          <span>
            <small>Location</small>
            {profile.location}
          </span>
        </li>
      </ul>

      <div className="profile-actions">
        <a
          className="btn btn-primary"
          href={profile.resume}
          download="Saradha_Shanmugam_Resume.pdf"
        >
          <DownloadIcon /> Download Resume
        </a>
        <div className="social-row">
          <a
            className="social-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Saradha on LinkedIn"
          >
            <LinkedInIcon /> LinkedIn
          </a>
          <a
            className="social-btn"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Saradha on GitHub"
          >
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>
    </aside>
  );
}
