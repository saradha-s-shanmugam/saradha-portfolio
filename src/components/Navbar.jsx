import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio.js';
import { DownloadIcon } from './Icons.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    navLinks.forEach((l) => { const el = document.getElementById(l.href.slice(1)); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><img src={profile.photo} alt="" width="1000" height="1000" decoding="async" /></span>
          <span className="brand-name">Saradha<span className="brand-dot">.</span></span>
        </a>
        <button className="nav-toggle" aria-expanded={open} aria-label="Toggle navigation menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <ul className={`nav-links${open ? ' is-open' : ''}`}>
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} className={active === l.href ? 'is-active' : ''} aria-current={active === l.href ? 'true' : undefined} onClick={() => { setOpen(false); setActive(l.href); }}>{l.label}</a></li>
          ))}
          <li><a className="nav-cta" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Resume</a></li>
        </ul>
      </nav>
    </header>
  );
}
