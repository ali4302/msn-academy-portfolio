import React from 'react';

const PythonProgramming = () => {
  return (
    <main className="course-page">
      <div className="container">
        <section className="course-hero">
          <div className="course-hero-content">
            <h1 className="course-title">Python Programming</h1>
            <p className="course-subtitle">Learn Python from basics to advanced programming concepts</p>
            <div className="course-meta">
              <span className="course-duration"><i className="fas fa-clock"></i> 3 Months</span>
              <span className="course-level"><i className="fas fa-signal"></i> Beginner to Advanced</span>
              <span className="course-students"><i className="fas fa-users"></i> 700+ Students</span>
            </div>
          </div>
          <div className="course-hero-image">
            <img src="/images/python_programming.jpeg" alt="Python Programming" />
          </div>
        </section>

        <section className="course-content">
          <div className="course-description">
            <h2>Course Overview</h2>
            <p>
              Master Python programming language from fundamentals to advanced concepts. Perfect for beginners 
              and those looking to enhance their programming skills.
            </p>
          </div>

          <div className="course-curriculum">
            <h2>What You'll Learn</h2>
            <ul className="curriculum-list">
              <li><i className="fas fa-check"></i> Python syntax and fundamentals</li>
              <li><i className="fas fa-check"></i> Data structures and algorithms</li>
              <li><i className="fas fa-check"></i> Object-oriented programming</li>
              <li><i className="fas fa-check"></i> File handling and databases</li>
              <li><i className="fas fa-check"></i> Web scraping with BeautifulSoup</li>
              <li><i className="fas fa-check"></i> Data analysis with Pandas</li>
              <li><i className="fas fa-check"></i> API development with Flask</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};

export default PythonProgramming;
