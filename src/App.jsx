import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import SkillsExplorer from './components/SkillsExplorer.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Journey from './components/Journey.jsx';
import Achievements from './components/Achievements.jsx';
import RecruiterCorner from './components/RecruiterCorner.jsx';
import Exploring from './components/Exploring.jsx';
import Contact from './components/Contact.jsx';
import FaqAssistant from './components/FaqAssistant.jsx';
import Reveal from './components/Reveal.jsx';
import { profile } from './data/portfolio.js';
import { GitHubIcon, LinkedInIcon, MailIcon } from './components/Icons.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal><About /></Reveal>
        <Reveal><SkillsExplorer /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Experience /></Reveal>
        <Reveal><Journey /></Reveal>
        <Reveal><Achievements /></Reveal>
        <Reveal><RecruiterCorner /></Reveal>
        <Reveal><Exploring /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>{profile.name}</strong>
            <p>AI &amp; ML Student · {profile.location}</p>
          </div>
          <div className="social-row">
            <a className="social-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="Saradha on GitHub"><GitHubIcon /> GitHub</a>
            <a className="social-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Saradha on LinkedIn"><LinkedInIcon /> LinkedIn</a>
            <a className="social-btn" href={`mailto:${profile.email}`} aria-label="Email Saradha"><MailIcon /> Email</a>
          </div>
          <p>© {new Date().getFullYear()} {profile.name} · Built with React JS</p>
        </div>
      </footer>
      <FaqAssistant />
    </>
  );
}
