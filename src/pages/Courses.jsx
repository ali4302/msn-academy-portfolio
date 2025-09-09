import React from 'react';
import { Link } from 'react-router-dom';

const Courses = () => {
  return (
    <div className="container">
      <main className="my-12">
        <section>
          <h2 className="section-header-title">
            Explore Our Comprehensive Course Offerings
          </h2>
          <div className="courses-grid">
            <Link to="/data-analyst" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="Data Analyst course thumbnail" className="course-image"
                    src="/images/data_analyst.jpeg" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">Data Analyst</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">5.0 (124)</span>
                  </div>
                  <p className="course-description">Master data analysis techniques, statistical methods, and visualization tools.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/python-programming" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="Python Programming course thumbnail" className="course-image"
                    src="/images/python_programming.jpeg" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">Python Programming</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">4.9 (98)</span>
                  </div>
                  <p className="course-description">Comprehensive Python programming course covering fundamentals and advanced topics.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/digital-marketing" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="Digital Marketing course thumbnail" className="course-image"
                    src="/images/digital_marketing.jpg" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">Digital Marketing</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">4.8 (167)</span>
                  </div>
                  <p className="course-description">Comprehensive digital marketing strategy covering SEO, social media, and analytics.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/frontend-development" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="Frontend Development course thumbnail" className="course-image"
                    src="/images/frontend_development.jpg" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">Frontend Development</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">4.9 (145)</span>
                  </div>
                  <p className="course-description">Learn HTML, CSS, JavaScript, and modern frameworks like React.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/mern-stack" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="MERN Stack course thumbnail" className="course-image"
                    src="/images/mern_stack.png" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">MERN Stack</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">4.8 (112)</span>
                  </div>
                  <p className="course-description">Master full-stack development with MongoDB, Express.js, React, and Node.js.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/graphic-designing" className="course-card-link">
              <div className="course-card">
                <div className="course-image-container">
                  <img alt="Graphic Designing course thumbnail" className="course-image"
                    src="/images/graphic_designing.jpg" />
                  <div className="course-badge">
                    <i className="fas fa-certificate"></i>
                    <span>Professional Certificate</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">Graphic Designing</h3>
                  <div className="course-rating">
                    <div className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="rating-text">4.9 (134)</span>
                  </div>
                  <p className="course-description">Master visual design principles using Adobe Creative Suite.</p>
                  <div className="course-actions">
                    <button className="btn btn-primary">Enroll Now</button>
                    <button className="btn btn-secondary">Watch Demo</button>
                  </div>
                </div>
              </div>
            </Link>

          </div>
        </section>
      </main>
    </div>
  );
};

export default Courses;
