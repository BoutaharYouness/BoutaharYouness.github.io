import React from 'react';

const Skills = () => {
  const technicalSkills = {
    "Mobile Development": ["Flutter", "Dart", "Kotlin", "Android Development"],
    "Frontend": ["Angular", "HTML", "CSS", "JavaScript", "TypeScript", "React"],
    "Backend": ["Spring Boot", "Java", "REST APIs", "Python"],
    "Databases": ["PostgreSQL", "MySQL", "H2", "SQLite", "Firebase"],
    "Tools & DevOps": ["Git", "GitHub", "Android Studio", "VS Code", "Cloudflare R2", "Google Play Console"],
  };

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <p>02 / Skills</p>
          <h2>Tools I use to build products.</h2>
        </div>
        <div className="skills-grid">
          {Object.entries(technicalSkills).map(([category, skills], index) => (
            <article className="skill-card" key={category}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{category}</h3>
              <div>{skills.map((skill) => <span className="tech-tag" key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;