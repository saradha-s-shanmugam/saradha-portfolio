import { useState } from 'react';
import { navLinks, profile } from '../data/portfolio.js';
import { DownloadIcon } from './Icons.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><img src={profile.photo} alt="" /></span>
          <span className="brand-name">Saradha<span className="brand-dot">.</span></span>
        </a>
        <button className="nav-toggle" aria-expanded={open} aria-label="Toggle navigation menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <ul className={`nav-links${open ? ' is-open' : ''}`}>
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
          <li><a className="nav-cta" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Resume</a></li>
        </ul>
      </nav>
    </header>
  );
}
