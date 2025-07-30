import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      {/* Demo Mode Banner */}
      <div className="demo-banner">
        <div className="container">
          <span className="demo-text">
            🚀 <strong>Demo Mode:</strong> Website running with mock data - all features fully functional!
          </span>
        </div>
      </div>
      
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L60 40L90 30L70 50L90 70L60 60L50 90L40 60L10 70L30 50L10 30L40 40L50 10Z" fill="#0EA5E9"/>
                <path d="M25 25L30 35L40 30L35 40L40 50L30 45L25 55L20 45L10 50L15 40L10 30L20 35L25 25Z" fill="#0284C7"/>
              </svg>
            </div>
            <span className="logo-text">SparkleClean</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            {user ? (
              <div className="user-menu">
                <Link to="/dashboard" className="btn btn-outline">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn btn-primary">
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="btn btn-outline">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile">
            <Link to="/" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/services" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
              Services
            </Link>
            <Link to="/about" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="nav-link-mobile logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </div>

      <style jsx>{`
        .demo-banner {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          text-align: center;
          padding: 0.5rem 0;
          font-size: 0.875rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .demo-text {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .header {
          background: white;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
        }

        .logo {
          display: flex;
          align-items: center;
          text-decoration: none;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text-primary);
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 0.5rem;
        }

        .logo-text {
          color: #0EA5E9;
          font-weight: 700;
        }

        .nav-desktop {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: var(--primary-color);
        }

        .auth-buttons {
          display: flex;
          gap: 1rem;
        }

        .user-menu,
        .auth-links {
          display: flex;
          gap: 1rem;
        }

        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .mobile-menu-btn span {
          width: 25px;
          height: 3px;
          background: var(--text-primary);
          margin: 3px 0;
          transition: 0.3s;
        }

        .nav-mobile {
          display: none;
          flex-direction: column;
          padding: 1rem 0;
          border-top: 1px solid var(--border-color);
        }

        .nav-link-mobile {
          padding: 0.75rem 0;
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 500;
          border-bottom: 1px solid var(--border-light);
        }

        .logout-btn {
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          color: var(--text-secondary);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .nav-desktop,
          .auth-buttons {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .nav-mobile {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Header; 
