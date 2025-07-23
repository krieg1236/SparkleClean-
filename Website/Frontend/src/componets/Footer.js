import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L60 40L90 30L70 50L90 70L60 60L50 90L40 60L10 70L30 50L10 30L40 40L50 10Z" fill="#0EA5E9"/>
                <path d="M25 25L30 35L40 30L35 40L40 50L30 45L25 55L20 45L10 50L15 40L10 30L20 35L25 25Z" fill="#0284C7"/>
              </svg>
            </div>
            <h2 className="logo-text">SparkleClean</h2>
          </div>
          <p className="footer-description">
            Professional cleaning services committed to excellence. Making spaces shine since 2015.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="#" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
        </div>

        <div className="footer-section footer-links">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/teams">Teams</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 SparkleClean. All rights reserved.</p>
        <div className="footer-bottom-links">
          <button type="button" className="footer-link-btn">Privacy Policy</button>
          <button type="button" className="footer-link-btn">Terms of Service</button>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #073B56;
          color: #ccc;
          padding: 40px 20px;
          font-size: 14px;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-section {
          margin-bottom: 20px;
        }

        .footer-brand {
          flex-basis: 70%;
        }

        .footer-links {
          flex-basis: 25%;
          text-align: right;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
        }

        .footer-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 8px;
        }

        .logo-text {
          color: #0EA5E9;
          font-weight: bold;
          font-size: 20px;
          margin: 0;
        }

        .footer-description {
          color: #ccc;
          margin-bottom: 15px;
          line-height: 1.6;
          font-size: 14px;
          max-width: 400px;
        }

        .social-links {
          display: flex;
          gap: 15px;
        }

        .social-links a {
          font-size: 18px;
          color: white;
          text-decoration: none;
        }

        .social-links a:hover {
          opacity: 0.7;
        }

        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: right;
        }

        .footer-links ul li {
          margin-bottom: 8px;
        }

        .footer-links ul li a {
          color: #ccc;
          text-decoration: none;
          font-size: 14px;
        }

        .footer-links ul li a:hover {
          color: #fff;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #004466;
          padding-top: 20px;
          max-width: 1200px;
          margin: 20px auto 0;
          flex-wrap: wrap;
        }

        .footer-bottom-links a {
          color: #ccc;
          font-size: 12px;
          margin-left: 20px;
          text-decoration: none;
        }

        .footer-bottom-links a:hover {
          color: #fff;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
          }

          .footer-section {
            flex-basis: 100%;
            margin-bottom: 30px;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-bottom-links a {
            margin: 10px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
