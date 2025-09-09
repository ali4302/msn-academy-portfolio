import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="msn-footer">
      <div className="container">
        <div className="msn-footer-grid">
          <div className="msn-footer-section">
            <h4>MSN Academy</h4>
            <ul className="msn-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/trainers">Team</Link></li>
              <li><Link to="/certificate">Certificate</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="msn-footer-section">
            <h4>Courses</h4>
            <ul className="msn-footer-links">
              <li><Link to="/data-analyst">Data Analyst</Link></li>
              <li><Link to="/python-programming">Python Programming</Link></li>
              <li><Link to="/digital-marketing">Digital Marketing</Link></li>
              <li><Link to="/frontend-development">Frontend Development</Link></li>
              <li><Link to="/graphic-designing">Graphic Designing</Link></li>
              <li><Link to="/mern-stack">MERN Stack</Link></li>
            </ul>
          </div>
          <div className="msn-footer-section">
            <h4>Support</h4>
            <ul className="msn-footer-links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="msn-footer-section msn-footer-contact">
            <h4>Contact</h4>
            <p>Email: msn.academy269@gmail.com</p>
            <p>Phone: +92 324 8290853</p>
            <div className="msn-social-icons">
              <a href="https://www.facebook.com/MSNAcademy" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com/MSNAcademy" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://www.linkedin.com/company/msn-academy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://www.instagram.com/msn.academy" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <div className="msn-footer-copyright">
          &copy; 2024 MSN Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
