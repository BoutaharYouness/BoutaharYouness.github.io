import React from 'react';

const experiences = [
  {
    title: "Mobile Developer",
    period: "2024",
    location: "Morocco",
    project: "Movie App",
    description: "Mobile application work for browsing recent, popular, and top-rated movies.",
    achievements: ["Configured TMDb API calls", "Implemented state management", "Developed search functionality"],
    technologies: ["Flutter", "Riverpod", "TMDb API"],
  },
  {
    title: "Mobile Developer",
    period: "2023",
    location: "Morocco",
    project: "Swipe & Click",
    description: "E-commerce application development with product navigation and smooth interactions.",
    achievements: ["Built vertical product navigation", "Added animated interactions", "Integrated PrestaShop web services"],
    technologies: ["Flutter", "PrestaShop", "Provider", "GitHub"],
  },
  {
    title: "Full-Stack Developer",
    period: "2022",
    location: "Morocco",
    project: "Smart Care",
    description: "Mobile application for managing intelligent medical prescriptions.",
    achievements: ["Built prescription workflows", "Supported treatment management", "Integrated application services"],
    technologies: ["Flutter", "Python", "FastAPI", "REST API"],
  },
];

const workflow = [
  ["01", "Discovery", "Understanding requirements and project objectives."],
  ["02", "Planning & Architecture", "Selecting technologies and designing the application structure."],
  ["03", "UI/UX Design", "Creating modern, intuitive, responsive interfaces."],
  ["04", "Development", "Implementing frontend, backend, APIs, and integrations."],
  ["05", "Testing & Optimization", "Improving performance, stability, and usability."],
  ["06", "Deployment", "Preparing applications and websites for production."],
];

const Experience = () => (
  <>
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <p>04 / Experience</p>
          <h2>Development experience.</h2>
        </div>
        <div className="timeline">
          {experiences.map((exp) => (
            <article className="timeline-item" key={exp.project}>
              <div className="timeline-meta"><span>{exp.period}</span><small>{exp.location}</small></div>
              <div className="timeline-card">
                <p>{exp.title}</p>
                <h3>{exp.project}</h3>
                <p>{exp.description}</p>
                <ul>{exp.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="project-tags">{exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="workflow-heading">
      <div className="container">
        <div className="section-heading">
          <p>05 / How I work</p>
          <h2 id="workflow-heading">A clear path from idea to release.</h2>
        </div>
        <div className="workflow-grid">
          {workflow.map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Experience;
