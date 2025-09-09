import React from 'react';

const GraphicDesigning = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">Graphic Designing</h1>
            <p className="course-subtitle">Create stunning visual designs and build your creative portfolio</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 2 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Beginner to Advanced</span>
              <span className="course-students"><i className="fas fa-users"></i> 350+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/graphic_designing.jpg" alt="Graphic Designing" />
          </div>
        </section>
      </div>
    </main>
  );
};

export default GraphicDesigning;
