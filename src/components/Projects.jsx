import React, { useEffect, useState } from 'react';
import { projects } from '../data/profile';

const Projects = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const close = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', close);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', close);
      document.body.classList.remove('modal-open');
    };
  }, [selected]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading">
          <p>03 / Featured projects</p>
          <h2>Selected work and experiments.</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <button className="project-preview" type="button" onClick={() => setSelected(project)} aria-label={`View details for ${project.name}`}>
                <div className={`preview-art preview-${index % 4}`}>
                  <div className="phone-frame">
                    <div className="phone-speaker"></div>
                    <span>{project.name.slice(0, 2).toUpperCase()}</span>
                  </div>
                </div>
                <div className="preview-status">{project.status}</div>
              </button>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-actions">
                  <button type="button" onClick={() => setSelected(project)}>View Details</button>
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                  {project.playStore && <a href={project.playStore} target="_blank" rel="noreferrer">Google Play ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close project details">×</button>
            <p className="project-category">{selected.category}</p>
            <h2 id="project-modal-title">{selected.name}</h2>
            <p className="modal-description">{selected.description}</p>
            <h3>Key highlights</h3>
            <ul>{selected.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <div className="project-tags">{selected.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="project-actions modal-actions">
              {selected.github && <a className="button button-primary" href={selected.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {selected.demo && <a className="button button-secondary" href={selected.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
              {selected.playStore && <a className="button button-secondary" href={selected.playStore} target="_blank" rel="noreferrer">Google Play ↗</a>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
