import React from 'react';

const Certificate = () => {
  return (
    <main className="container main-content">
      <section className="certificate-hero">
        <div className="certificate-hero-content">
          <h2 className="certificate-hero-title">
            Certificate Verification
          </h2>
          <p className="certificate-hero-description">
            Easily verify your MSN Academy certificate. Enter your unique ID and role to check its authenticity.
          </p>
          <form className="certificate-form" id="verification-form">
            <div className="form-group">
              <label className="form-label" htmlFor="role">
                Choose Your Role
              </label>
              <select className="form-input" id="role" name="role" required>
                <option value="">Select Role</option>
                <option value="student">Student</option>
                <option value="interns">Interns</option>
                <option value="Achievement">Achievement</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="certificate-code">
                Enter Certificate ID/Code
              </label>
              <input 
                className="form-input" 
                id="certificate-code" 
                name="certificate-code" 
                placeholder="Enter certificate ID or verification code"
                required 
                type="text" 
              />
            </div>
            <button className="btn btn-red certificate-verify-btn" type="submit" id="verify-btn">
              <i className="fas fa-search"></i>
              Verify Certificate
            </button>
          </form>
        </div>
        <div className="certificate-hero-visual" id="certificate-hero-visual">
          <div className="certificate-preview" id="certificate-preview">
            <img 
              alt="MSN Academy certificate sample" 
              className="certificate-image" 
              id="hero-certificate-image" 
              src="/certificates/Student Course Completion Certificate.png"
            />
          </div>
        </div>
      </section>

      <section className="certificate-steps-section" id="steps-section">
        <div className="steps-header">
          <h3 className="steps-title">Certificate Verification Made Simple</h3>
          <p className="steps-description">
            Verify the authenticity of your MSN Academy certificate online and share your achievement with others.
          </p>
        </div>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-circle">
              <i className="fas fa-user-check"></i>
            </div>
            <h4 className="step-title">Choose Your Role</h4>
            <p className="step-description">Select whether you are a student or employer to proceed</p>
          </div>
          <div className="step-item">
            <div className="step-circle">
              <i className="fas fa-id-card"></i>
            </div>
            <h4 className="step-title">Enter Your ID</h4>
            <p className="step-description">Provide the unique certificate ID to verify authenticity</p>
          </div>
          <div className="step-item">
            <div className="step-circle">
              <i className="fas fa-certificate"></i>
            </div>
            <h4 className="step-title">Verify Your Certificate</h4>
            <p className="step-description">Click the button below to verify your certificate.</p>
          </div>
        </div>
        <div className="steps-cta">
          <button className="btn btn-red verify-now-btn">
            <i className="fas fa-shield-check"></i>
            Verify Now
          </button>
        </div>
      </section>
    </main>
  );
};

export default Certificate;
