import React, { useState } from 'react';
import { profile } from '../data/profile';

const services = [
  ["Android Application Development", "Native Android solutions with practical architecture and device integration."],
  ["Flutter Cross-Platform Applications", "Consistent mobile experiences built from a shared codebase."],
  ["Full-Stack Web Development", "Connected frontend, backend, database, and deployment workflows."],
  ["Spring Boot Backend Development", "Structured APIs and server-side applications with Java."],
  ["Angular Frontend Development", "Modern, maintainable interfaces for web applications."],
  ["API & Database Integration", "Reliable service integration and persistent application data."],
];

const Footer = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const year = new Date().getFullYear();

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    setSent(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="section services-section" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-heading">
            <p>06 / Services</p>
            <h2 id="services-heading">What I can help you build.</h2>
          </div>
          <div className="services-grid">
            {services.map(([title, text]) => (
              <article key={title}><span>↗</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <footer id="contact" className="footer">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span></span> Let's work together</p>
            <h2>Have a project in mind?</h2>
            <p>Tell me about your idea, the problem you're solving, or the application you want to improve.</p>
            <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Name<input required type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></label>
            <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} /></label>
            <label>Project details<textarea required rows="5" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}></textarea></label>
            <button className="button button-primary" type="submit">Send Message</button>
            {sent && <p className="form-status" role="status">Your email application should open with the prepared message.</p>}
          </form>
        </div>
        <div className="container footer-bottom">
          <p>© {year} Youness Boutahary</p>
          <p>Morocco · Full-Stack & Mobile Development</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
