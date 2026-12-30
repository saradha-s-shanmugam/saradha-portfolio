import { navLinks, profile } from '../data/portfolio.js';

// Floating glass navigation pill that stays at the top while scrolling.
export default function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar glass" aria-label="Main navigation">
        <a className="brand" href="#home">
          <span className="brand-mark"><img src={profile.photo} alt="" /></span>
          <span className="brand-name">Saradha</span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a className="nav-cta" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf">
          Resume
        </a>
      </nav>
    </header>
  );
}
