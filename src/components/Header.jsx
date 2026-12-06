import React, { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const Header = ({ theme, onThemeChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener('resize', closeMenu);
    return () => window.removeEventListener('resize', closeMenu);
  }, []);

  const links = [
    ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact'],
  ];

  return (
    <>
      <nav className="navbar" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Youness Boutahary home">
            <span>YB</span>
          </a>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
          <div id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </div>
          <button className="theme-button" type="button" onClick={onThemeChange} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </nav>
      <header id="top" className="hero">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> Available for opportunities</p>
            <h1>Youness <strong>Boutahary</strong></h1>
            <p className="hero-role">{profile.title}</p>
            <p className="hero-description">I build modern web and mobile applications, transforming ideas into reliable, scalable, and user-friendly digital products.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View My Projects</a>
              <a className="button button-secondary" href="#contact">Hire Me</a>
            </div>
            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
              {profile.cvUrl ? <a href={profile.cvUrl} download>Download CV ↓</a> : <a href={`mailto:${profile.email}?subject=CV request`}>Request CV</a>}
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer workspace illustration">
            <div className="code-window">
              <div className="window-bar"><i></i><i></i><i></i><span>portfolio.dart</span></div>
              <pre><code><span>class</span> <b>Developer</b> {'{'}{"\n"}  <em>final</em> name = <q>'Youness'</q>;{"\n"}  <em>final</em> location = <q>'Morocco'</q>;{"\n"}{"\n"}  <b>Future&lt;Product&gt;</b> build() {"{"}{"\n"}    <em>return</em> createWithQuality();{"\n"}  {"}"}{"\n"}{"}"}</code></pre>
            </div>
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;