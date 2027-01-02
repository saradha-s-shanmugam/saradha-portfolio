import { useState } from 'react';
import { profile } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from './Icons.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) errs.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) errs.message = 'Please write a message of at least 10 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const body = `Hi Saradha,\n\n${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Have an Opportunity or an Idea? Let's Connect." />
        <p className="section-intro">I am open to internship opportunities and would love to connect.</p>
        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card card">
              <span className="detail-icon"><MailIcon /></span>
              <span><small>Email me at</small><strong>{profile.email}</strong></span>
              <button className="btn btn-outline btn-small" onClick={copyEmail}>{copied ? 'Copied!' : 'Copy Email'}</button>
            </div>
            <a className="contact-card card" href={profile.phoneHref}><span className="detail-icon"><PhoneIcon /></span><span><small>Call me at</small><strong>{profile.phone}</strong></span><ArrowIcon /></a>
            <div className="contact-card card"><span className="detail-icon"><PinIcon /></span><span><small>Based in</small><strong>{profile.location}</strong></span></div>
            <a className="contact-card card" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="detail-icon"><LinkedInIcon /></span><span><small>Connect on</small><strong>LinkedIn</strong></span><ArrowIcon /></a>
            <a className="contact-card card" href={profile.github} target="_blank" rel="noreferrer"><span className="detail-icon"><GitHubIcon /></span><span><small>See my code on</small><strong>GitHub</strong></span><ArrowIcon /></a>
            <a className="btn btn-primary btn-large" href={profile.resume} download="Saradha_Shanmugam_Resume.pdf"><DownloadIcon /> Download My Resume</a>
          </div>
          <form className="card contact-form" onSubmit={submit} noValidate>
            <h3>Send me a message</h3>
            <p className="detail">This opens your email app with the message ready to send.</p>
            <label>Name<input value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <span className="form-error">{errors.name}</span>}</label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />{errors.email && <span className="form-error">{errors.email}</span>}</label>
            <label>Subject<input value={form.subject} onChange={set('subject')} aria-invalid={!!errors.subject} />{errors.subject && <span className="form-error">{errors.subject}</span>}</label>
            <label>Message<textarea rows="5" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />{errors.message && <span className="form-error">{errors.message}</span>}</label>
            <button className="btn btn-primary" type="submit">Send via Email <ArrowIcon /></button>
          </form>
        </div>
        <p className="closing">Thank you for visiting my portfolio — I look forward to connecting and growing with new opportunities.</p>
      </div>
    </section>
  );
}
