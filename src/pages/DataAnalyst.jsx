import React from 'react';

const DataAnalyst = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">Data Analysis</h1>
            <p className="course-subtitle">Learn to analyze data and make informed business decisions</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 3 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Intermediate</span>
              <span className="course-students"><i className="fas fa-users"></i> 250+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/data_analyst.jpeg" alt="Data Analysis" />
          </div>
        </section>
      </div>
    </main>
  );
};

export default DataAnalyst;
