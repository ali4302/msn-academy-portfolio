import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main className="container">
      <div className="main-content-wrapper">
        <section className="empower-section animate-fadeIn animate-delay-200">
          <div className="text-content">
            <h2 className="section-heading">Empower Your Future with MSN Academy</h2>
            <p className="section-paragraph">
              At MSN Academy, we're dedicated to helping you take your freelancing career to the next level. Our expert-led courses and mentorship programs are designed to equip you with the skills and knowledge you need to succeed in today's competitive market. Whether you're just starting out or looking to sharpen your skills, MSN Academy is here to support your journey.
            </p>
            <button className="join-button learn-more-alt">Learn More</button>
          </div>
          <div className="image-container">
            <img alt="Three people collaborating and looking at a laptop" className="rounded-xl shadow-lg"
              src="https://storage.googleapis.com/a1aa/image/48bbe154-0be0-49ad-da31-c6ca90856937.jpg" width="256" height="192" />
          </div>
        </section>

        <hr className="section-separator" />

        <section className="animate-fadeIn animate-delay-400">
          <h3 className="section-subheading text-center">Explore Our Comprehensive Course Offerings</h3>
          <p className="section-intro text-center">
            At MSN Academy, we provide a diverse range of courses designed to equip you with the skills needed to thrive in the digital economy.
          </p>
          <div className="course-grid">
            <Link to="/digital-marketing">
              <div className="course-card hover-lift">
                <img alt="Digital Marketing course thumbnail" className="course-thumbnail"
                  src="/images/digital_marketing.jpg" width="240" height="160" />
                <h4 className="index-course-title">Digital Marketing</h4>
                <p className="index-course-description">Learn the fundamentals of digital marketing and online branding.</p>
                <div className="course-buttons">
                  <button className="learn-more-button">Enroll Now</button>
                  <button className="enroll-now-button">Watch Demo</button>
                </div>
              </div>
            </Link>
            <Link to="/frontend-development">
              <div className="course-card hover-lift">
                <img alt="Web Development course thumbnail" className="course-thumbnail"
                  src="/images/frontend_development.jpg" width="240" height="160" />
                <h4 className="index-course-title">Frontend Developer</h4>
                <p className="index-course-description">Master front-end and back-end web development skills.</p>
                <div className="course-buttons">
                  <button className="learn-more-button">Enroll Now</button>
                  <button className="enroll-now-button">Watch Demo</button>
                </div>
              </div>
            </Link>
            <Link to="/data-analyst">
              <div className="course-card hover-lift">
                <img alt="Data Analyst course thumbnail" className="course-thumbnail"
                  src="/images/data_analyst.jpeg" width="240" height="160" />
                <h4 className="index-course-title">Data Analyst</h4>
                <p className="index-course-description">Analyze and interpret complex data to make informed decisions.</p>
                <div className="course-buttons">
                  <button className="learn-more-button">Enroll Now</button>
                  <button className="enroll-now-button">Watch Demo</button>
                </div>
              </div>
            </Link>
          </div>
        </section>

        <hr className="section-separator" />

        <section className="founder-section">
          <div className="founder-content-wrapper">
            <h3 className="founder-heading">Meet Muhammad Suleman: Visionary Leader of MSN Academy</h3>
            <div className="founder-main-content">
              <div className="founder-details-columns">
                <div className="founder-detail-item">
                  <h4 className="founder-detail-heading">Vision</h4>
                  <p>To become the most successful nation-building academy, empowering individuals with
                    in-demand tech skills, innovation, and a growth mindset to shape the future of Pakistan and
                    beyond.</p>
                </div>
                <div className="founder-detail-item">
                  <h4 className="founder-detail-heading">Experience</h4>
                  <p>10+ years in tech education and mentorship.</p>
                </div>
              </div>
              <div className="founder-image-container">
                <img alt="Portrait of Muhammad Suleman" className="founder-image"
                  src="/images/suleman.png" width="200" height="200" />
              </div>
            </div>
          </div>
        </section>

        <hr className="section-separator" />

        <section className="animate-fadeIn animate-delay-800">
          <h4 className="section-subheading text-center">Stand Out in Learning</h4>
          <div className="standout-section hover-lift">
            <div className="text-content">
              <h5>Why Choose MSN Academy?</h5>
              <p>
                Expert instructors, practical projects, and a supportive community are at the core of our learning experience. We don't just teach theory; we provide hands-on projects that prepare you for the real world of freelancing.
              </p>
            </div>
            <div className="image-container">
              <img alt="Image representing competitive edge in learning" className="rounded-lg shadow-lg"
                src="/images/edge.png" width="320" height="240" />
            </div>
          </div>
        </section>

        <hr className="section-separator" />

        <section className="animate-fadeIn animate-delay-1000">
          <h5 className="section-subheading text-center team-heading">Our Management Team</h5>
          <div className="team-grid">
            <div className="team-member hover-lift animate-fadeIn animate-delay-1000">
              <img alt="Muhammad Suleman portrait" src="/images/suleman.png" width="80" height="80" />
              <p className="team-member-name">Muhammad Suleman</p>
              <p className="team-member-title">Founder &amp; CEO</p>
              <p>Passionate about mentoring in data science and freelancing.</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-1200">
              <img alt="Rija khan portrait" src="/images/rija.png" width="80" height="80" />
              <p className="team-member-name">Rija Khan</p>
              <p className="team-member-title">HR Admin</p>
              <p>Expert in employee relations and administrative HR processes</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-1400">
              <img alt="Ashba Azeem portrait" src="/images/ashba.png" width="80" height="80" />
              <p className="team-member-name">Ashba Azeem</p>
              <p className="team-member-title">Content Manager</p>
              <p>Specializes in managing and creating engaging digital content.</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-1600">
              <img alt="Haadya Khan portrait" src="/images/rija.png" width="80" height="80" />
              <p className="team-member-name">Haadya Khan</p>
              <p className="team-member-title">Content Marketing Mentor</p>
              <p>Creates and promotes engaging content to boost brand awareness and audience engagement.</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-1800">
              <img alt="Daniyal Ahmed portrait" src="/images/daniyal.png" width="80" height="80" />
              <p className="team-member-name">Daniyal Ahmed</p>
              <p className="team-member-title">Development Lead</p>
              <p>Proficient in software development and system architecture design</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-2000">
              <img alt="Laraib Ali portrait" src="/images/laraib.png" width="80" height="80" />
              <p className="team-member-name">Laraib Ali</p>
              <p className="team-member-title">Strategic Finance Lead</p>
              <p>Guiding students in building successful freelancing careers.</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="team-member hover-lift animate-fadeIn animate-delay-2200 team-member-span-2">
              <img alt="Najam Ur Rahman portrait" src="/images/najam.png" width="80" height="80" />
              <p className="team-member-name">Najam Ur Rahman</p>
              <p className="team-member-title">Technical Mentor</p>
              <p>Guides learners in mastering technical skills and real-world projects.</p>
              <div className="team-member-socials">
                <a aria-label="Twitter" href="#"><i className="fab fa-twitter"></i></a>
                <a aria-label="LinkedIn" href="#"><i className="fab fa-linkedin-in"></i></a>
                <a aria-label="Facebook" href="#"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
