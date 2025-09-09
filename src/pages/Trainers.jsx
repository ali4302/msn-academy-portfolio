import React from 'react';

const Trainers = () => {
  return (
    <main className="container my-12">
      <section className="trainers-section-title">
        <h2>Our Trainers</h2>
      </section>

      <div className="grid-container trainers">
        <div className="trainer-card">
          <img alt="Muhammad Furqan" className="trainer-avatar" src="/images/laraib.png" />
          <h3 className="trainer-name">Muhammad Furqan</h3>
          <p className="trainer-title">Graphic Design Trainer</p>
          <p className="trainer-bio">Expert in UI/UX design with 5+ years experience in creating stunning visual designs.</p>
          <div className="trainer-skills">
            <span className="skill-tag">Photoshop</span>
            <span className="skill-tag">Illustrator</span>
            <span className="skill-tag">Figma</span>
          </div>
        </div>

        <div className="trainer-card">
          <img alt="Daniyal Ahmed" className="trainer-avatar" src="/images/daniyal.png" />
          <h3 className="trainer-name">Daniyal Ahmed</h3>
          <p className="trainer-title">Web Development Trainer</p>
          <p className="trainer-bio">Full-stack developer with expertise in modern frameworks and 7+ years industry experience.</p>
          <div className="trainer-skills">
            <span className="skill-tag">React</span>
            <span className="skill-tag">Node.js</span>
            <span className="skill-tag">MongoDB</span>
          </div>
        </div>

        <div className="trainer-card">
          <img alt="Laraib Nasir" className="trainer-avatar" src="/images/najam.png" />
          <h3 className="trainer-name">Laraib Nasir</h3>
          <p className="trainer-title">Data Science Trainer</p>
          <p className="trainer-bio">Data scientist specializing in machine learning and analytics with industry research background.</p>
          <div className="trainer-skills">
            <span className="skill-tag">Python</span>
            <span className="skill-tag">Machine Learning</span>
            <span className="skill-tag">Pandas</span>
          </div>
        </div>

        <div className="trainer-card">
          <img alt="Najam Ali" className="trainer-avatar" src="/images/laraib.png" />
          <h3 className="trainer-name">Najam Ali</h3>
          <p className="trainer-title">Digital Marketing Trainer</p>
          <p className="trainer-bio">Marketing strategist with proven track record in digital campaigns and social media growth.</p>
          <div className="trainer-skills">
            <span className="skill-tag">SEO</span>
            <span className="skill-tag">Social Media</span>
            <span className="skill-tag">Google Ads</span>
          </div>
        </div>
      </div>

      <section>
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
    </main>
  );
};

export default Trainers;
