import { profile } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  DownloadIcon,
  ArrowIcon,
  LinkedInIcon,
  GitHubIcon,
} from './Icons.jsx';

export default function Contact() {
  return (
    <section className="section glass contact" id="contact">
      <SectionHeading eyebrow="Let's connect" title="Contact" />
      <p className="body-text">
        I am open to internship opportunities and would love to connect.
        Feel free to reach out by phone or email, or through LinkedIn and GitHub.
      </p>

      <div className="contact-grid">
        <a className="contact-card glass-inner" href={`mailto:${profile.email}`}>
          <span className="detail-icon"><MailIcon /></span>
          <span>
            <small>Email me at</small>
            <strong>{profile.email}</strong>
          </span>
          <ArrowIcon />
        </a>


        <a className="contact-card glass-inner" href={profile.phoneHref}>
          <span className="detail-icon"><PhoneIcon /></span>
          <span>
            <small>Call me at</small>
            <strong>{profile.phone}</strong>
          </span>
          <ArrowIcon />
        </a>

        <div className="contact-card glass-inner">
          <span className="detail-icon"><PinIcon /></span>
          <span>
            <small>Based in</small>
            <strong>{profile.location}</strong>
          </span>
        </div>

        <a
          className="contact-card glass-inner"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <span className="detail-icon"><LinkedInIcon /></span>
          <span>
            <small>Connect on</small>
            <strong>LinkedIn</strong>
          </span>
          <ArrowIcon />
        </a>

        <a
          className="contact-card glass-inner"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <span className="detail-icon"><GitHubIcon /></span>
          <span>
            <small>See my code on</small>
            <strong>GitHub</strong>
          </span>
          <ArrowIcon />
        </a>
      </div>

      <a className="btn btn-primary btn-large" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf">
        <DownloadIcon /> Download My Resume
      </a>
    </section>
  );
}
