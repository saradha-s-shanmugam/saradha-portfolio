import Navbar from './components/Navbar.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import Reveal from './components/Reveal.jsx';
import { profile } from './data/portfolio.js';

// App is the main component. It arranges the page like the vCard reference:
// a profile sidebar on the left, and all the sections flowing on the right.
export default function App() {
  return (
    <>
      {/* Soft pink–purple gradient blobs floating behind the glass cards */}
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob blob-pink" />
        <span className="blob blob-purple" />
        <span className="blob blob-lilac" />
        <span className="blob blob-rose" />
      </div>

      <Navbar />

      <main className="layout">
        <Reveal className="sidebar-wrap">
          <ProfileCard />
        </Reveal>

        <div className="content">
          <Reveal><About /></Reveal>
          <Reveal><Education /></Reveal>
          <Reveal><Skills /></Reveal>
          <Reveal><Projects /></Reveal>
          <Reveal><Certifications /></Reveal>
          <Reveal><Experience /></Reveal>
          <Reveal><Contact /></Reveal>
        </div>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with React JS
          in a liquid glass + spatial UI style.
        </p>
      </footer>
    </>
  );
}
