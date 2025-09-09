import React from 'react';

const FrontendDevelopment = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">Frontend Development</h1>
            <p className="course-subtitle">Master the art of creating beautiful and interactive web interfaces</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 3 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Beginner to Advanced</span>
              <span className="course-students"><i className="fas fa-users"></i> 500+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/frontend_development.jpg" alt="Frontend Development" />
          </div>
        </section>

        <section className="course-content">
          <div className="course-description">
            <h2>Course Overview</h2>
            <p>
              Learn to build modern, responsive websites and web applications using the latest frontend technologies. 
              This comprehensive course covers everything from basic HTML and CSS to advanced JavaScript frameworks.
            </p>
          </div>

          <div className="course-curriculum">
            <h2>What You'll Learn</h2>
            <ul className="curriculum-list">
              <li><i className="fas fa-check"></i> HTML5 and semantic markup</li>
              <li><i className="fas fa-check"></i> CSS3, Flexbox, and Grid layouts</li>
              <li><i className="fas fa-check"></i> Responsive web design principles</li>
              <li><i className="fas fa-check"></i> JavaScript fundamentals and ES6+</li>
              <li><i className="fas fa-check"></i> DOM manipulation and event handling</li>
              <li><i className="fas fa-check"></i> React.js for building interactive UIs</li>
              <li><i className="fas fa-check"></i> Version control with Git and GitHub</li>
              <li><i className="fas fa-check"></i> Web performance optimization</li>
            </ul>
          </div>

          <div className="course-instructor">
            <h2>Your Instructor</h2>
            <div className="instructor-card">
              <img src="/images/najam.png" alt="Najam Ul Hassan" />
              <div className="instructor-info">
                <h3>Najam Ul Hassan</h3>
                <p className="instructor-role">Lead Frontend Developer</p>
                <p className="instructor-bio">
                  5+ years of experience in frontend development with expertise in React, Vue.js, and modern web technologies.
                </p>
              </div>
            </div>
          </div>

          <div className="course-enrollment">
            <div className="enrollment-card">
              <h3>Ready to Start?</h3>
              <p>Join hundreds of students who have already transformed their careers</p>
              <div className="course-price">
                <span className="price">$299</span>
                <span className="price-note">One-time payment</span>
              </div>
              <button className="btn btn-primary btn-large">Enroll Now</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default FrontendDevelopment;
