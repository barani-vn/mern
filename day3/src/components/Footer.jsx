
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Edu<span>Learn</span></h2>
          <p>
            Empowering learners through quality education
            and practical online courses.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <a href="#contact">Help Center</a>
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms & Conditions</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@edulearn.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 EduLearn. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
