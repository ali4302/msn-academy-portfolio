import React, { useState, useEffect } from 'react';

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check form validity
    if (e.target.checkValidity()) {
      // Show the modal
      setIsModalOpen(true);
      // Clear the form fields
      e.target.reset();
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    // IntersectionObserver for scroll-triggered animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <main className="main-content container">
        <section className="hero-section contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Get in Touch</h1>
            <p className="contact-hero-description">
              Have a question or want to learn more? Fill out the form below and we'll get back to you as soon as possible.
            </p>
            <div className="contact-hero-stats">
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
          <div className="contact-hero-visual">
            <div className="contact-illustration">
              <i className="fas fa-envelope-open-text contact-main-icon"></i>
              <div className="floating-icons">
                <i className="fas fa-phone floating-icon"></i>
                <i className="fas fa-map-marker-alt floating-icon"></i>
                <i className="fab fa-whatsapp floating-icon"></i>
              </div>
            </div>
          </div>
        </section>
        
        <section className="contact-section animate-on-scroll">
          <div className="contact-form-container">
            <h2>Send us a Message</h2>
            <form className="contact-form" id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input 
                  className="form-input" 
                  id="name" 
                  name="name" 
                  placeholder="Enter your full name"
                  required 
                  type="text" 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  className="form-input" 
                  id="email" 
                  name="email" 
                  placeholder="Enter your email address"
                  required 
                  type="email" 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input 
                  className="form-input" 
                  id="subject" 
                  name="subject"
                  placeholder="Subject of your message" 
                  required 
                  type="text" 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea 
                  className="form-input form-textarea" 
                  id="message" 
                  name="message"
                  placeholder="Write your message here" 
                  required 
                  rows="5"
                ></textarea>
              </div>
              <button className="form-button" type="submit">Send Message</button>
            </form>
          </div>
          
          <div className="contact-details-container animate-on-scroll">
            <h2>Our Details</h2>
            <div className="space-y-4">
              <div className="detail-item">
                <i className="fas fa-envelope detail-icon"></i>
                <div className="detail-content">
                  <p className="detail-title">Email Address</p>
                  <a className="detail-link" href="mailto:msn.academy269@gmail.com">msn.academy269@gmail.com</a>
                </div>
              </div>
              <div className="detail-item">
                <i className="fas fa-phone-alt detail-icon"></i>
                <div className="detail-content">
                  <p className="detail-title">Phone Number</p>
                  <a className="detail-link" href="tel:+923248290853">+92 324 8290853</a>
                </div>
              </div>
              <div className="detail-item">
                <i className="fas fa-map-marker-alt detail-icon"></i>
                <div className="detail-content">
                  <p className="detail-title">Address</p>
                  <p className="detail-text">123 Tech Street, Karachi, Pakistan</p>
                </div>
              </div>
            </div>
            
            <div className="social-media-container">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a aria-label="Facebook" className="social-icon-link" href="https://www.facebook.com/MSNAcademy" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a aria-label="Twitter" className="social-icon-link" href="https://twitter.com/MSNAcademy" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-twitter"></i>
                </a>
                <a aria-label="LinkedIn" className="social-icon-link" href="https://www.linkedin.com/company/msn-academy" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a aria-label="Instagram" className="social-icon-link" href="https://www.instagram.com/msn.academy" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal" id="message-modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <p className="text-lg font-semibold mb-4">Message Sent!</p>
            <p className="text-gray-700">
              Thank you for contacting us. We will get back to you shortly.
            </p>
            <button 
              className="mt-4 bg-[#00122E] text-white rounded-lg px-6 py-2 font-bold hover:bg-[#000d1a]"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
