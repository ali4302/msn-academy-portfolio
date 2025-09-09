import React from 'react';

const MernStack = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">MERN Stack Development</h1>
            <p className="course-subtitle">Build full-stack web applications with MongoDB, Express, React & Node.js</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 4 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Intermediate</span>
              <span className="course-students"><i className="fas fa-users"></i> 300+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/mern_stack.png" alt="MERN Stack" />
          </div>
        </section>

        <section className="course-content">
          <div className="course-description">
            <h2>Course Overview</h2>
            <p>
              Master full-stack web development with the MERN stack. Learn to build scalable web applications 
              from frontend to backend with modern JavaScript technologies.
            </p>
          </div>

          <div className="course-curriculum">
            <h2>What You'll Learn</h2>
            <ul className="curriculum-list">
              <li><i className="fas fa-check"></i> MongoDB database design and operations</li>
              <li><i className="fas fa-check"></i> Express.js server-side development</li>
              <li><i className="fas fa-check"></i> React.js for dynamic user interfaces</li>
              <li><i className="fas fa-check"></i> Node.js backend development</li>
              <li><i className="fas fa-check"></i> RESTful API development</li>
              <li><i className="fas fa-check"></i> Authentication and authorization</li>
              <li><i className="fas fa-check"></i> Deployment and hosting</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};

export default MernStack;
