import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p>01 / About</p>
          <h2>Building practical digital solutions.</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>I'm a software developer based in <strong>Morocco</strong>, passionate about building practical digital solutions and modern applications.</p>
            <p>I work across mobile and web development, combining frontend interfaces, backend systems, database integration, and deployment workflows.</p>
          </div>
          <div className="about-services">
            {['Mobile application development', 'Full-stack web development', 'UI/UX implementation', 'API integration', 'Database architecture', 'Application optimization', 'Deployment and publishing'].map((item) => (
              <span key={item}><i>✓</i>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;