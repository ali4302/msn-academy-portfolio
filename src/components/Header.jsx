import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  
  const getHeroContent = () => {
    switch (location.pathname) {
      case '/':
        return {
          title: "Empowering Pakistan's Freelancers & Developers 🇵🇰",
          description: "We help freelancers and developers grow by providing quality courses and mentorship to get your skills to the next level.",
          buttonText: "Enroll Now",
          showHero: true
        };
      case '/courses':
        return {
          title: "Master the Skills to Shape Your Future",
          description: "Explore our courses designed to empower you with the skills needed to succeed in the digital world.",
          buttonText: "Enroll Now",
          showHero: true
        };
      case '/trainers':
        return {
          showHero: false
        };
      case '/certificate':
        return {
          showHero: false
        };
      case '/contact':
        return {
          showHero: false
        };
      default:
        return {
          title: "Empowering Pakistan's Freelancers & Developers 🇵🇰",
          description: "We help freelancers and developers grow by providing quality courses and mentorship to get your skills to the next level.",
          buttonText: "Enroll Now",
          showHero: true
        };
    }
  };

  const heroContent = getHeroContent();
  
  return (
    <header className="msn-header">
      <div className="container">
        <nav className="msn-header-nav">
          <div className="msn-header-brand">
            <img alt="MSN Academy logo" className="msn-logo" src="/images/logo.png" />
          </div>
          <ul className="msn-nav-links">
            <li><Link to="/" className={`msn-nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link></li>
            <li><Link to="/courses" className={`msn-nav-link ${location.pathname === '/courses' ? 'active' : ''}`}>Courses</Link></li>
            <li><Link to="/trainers" className={`msn-nav-link ${location.pathname === '/trainers' ? 'active' : ''}`}>Team</Link></li>
            <li><Link to="/certificate" className={`msn-nav-link ${location.pathname === '/certificate' ? 'active' : ''}`}>Certificate</Link></li>
            <li><Link to="/contact" className={`msn-nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact Us</Link></li>
            
            <a href="https://forms.gle/c82S9HnVPQCKf1vE8" className="msn-btn msn-btn-primary" target="_blank" rel="noopener noreferrer">Join Now</a>
            <a href="#" className="msn-btn msn-btn-secondary">Learn</a>
          </ul>
          <div className="msn-header-buttons">
            <a href="https://forms.gle/c82S9HnVPQCKf1vE8" className="msn-btn msn-btn-primary" target="_blank" rel="noopener noreferrer">Join Now</a>
            <a href="#" className="msn-btn msn-btn-secondary">Learn</a>
          </div>
          <button className="msn-mobile-menu-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </nav>
      </div>
      {heroContent.showHero && (
        <div className="msn-hero">
          <div className="container">
            <div className="msn-hero-content">
              <h1 className="msn-hero-title">
                {heroContent.title}
              </h1>
              <p className="msn-hero-description">
                {heroContent.description}
              </p>
              <a href="https://forms.gle/c82S9HnVPQCKf1vE8" className="msn-btn msn-btn-primary msn-hero-btn" target="_blank" rel="noopener noreferrer">{heroContent.buttonText}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
