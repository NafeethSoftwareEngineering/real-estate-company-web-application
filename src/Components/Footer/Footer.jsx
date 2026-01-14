import React from "react";
import { RiUser5Line } from "react-icons/ri";
import { CiLocationOn } from "react-icons/ci";
import { CiMobile1 } from "react-icons/ci";
import { RiContactsBook2Line } from "react-icons/ri";
import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import "./Footer.css";

const Footer = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".footer-brand", {
      origin: "left",
      distance: "50px",
      duration: 1000,
    });

    sr.reveal(".footer-section", {
      origin: "bottom",
      distance: "40px",
      interval: 150,
      duration: 900,
    });

    sr.reveal(".footer-bottom", {
      opacity: 0,
      duration: 1000,
    });

    return () => sr.destroy();
  }, []);
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="brand-header">
            <RiUser5Line className="react-icon" />

            <h2 className="brand-name">EstateHorizon.</h2>
          </div>
          <p className="brand-description">
            Connecting you with the most exclusive properties worldwide. We
            don't just sell houses; we help you find your home.
          </p>
          <div className="social-links">
            <a href="#" className="social-link">
              T
            </a>
            <a href="#" className="social-link">
              I
            </a>
            <a href="#" className="social-link">
              L
            </a>
          </div>
        </div>

        {/* Company Section */}
        <div className="footer-section">
          <h3 className="section-title">Company</h3>
          <ul className="section-links">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Our Team</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3 className="section-title">Contact</h3>
          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon">
                <CiLocationOn />
              </span>
              <span>123 Real Estate Blvd, NY</span>
            </li>
            <li className="contact-item">
              <span className="contact-icon">
                <CiMobile1 />
              </span>
              <span>(800) 123-4567</span>
            </li>
            <li className="contact-item">
              <span className="contact-icon">
                <RiContactsBook2Line />
              </span>
              <span>hello@estatehorizon.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p className="copyright">
          © 2024 EstateHorizon Inc. All rights reserved.
        </p>
        <p className="credits">Designed with in California.</p>
      </div>
    </footer>
  );
};

export default Footer;
