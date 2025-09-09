import React from 'react';

const DigitalMarketing = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">Digital Marketing</h1>
            <p className="course-subtitle">Master online marketing strategies and grow your business</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 2 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Beginner to Intermediate</span>
              <span className="course-students"><i className="fas fa-users"></i> 400+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/digital_marketing.jpg" alt="Digital Marketing" />
          </div>
        </section>
      </div>
    </main>
  );
};

export default DigitalMarketing;
