import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 10L60 40L90 30L70 50L90 70L60 60L50 90L40 60L10 70L30 50L10 30L40 40L50 10Z" fill="#0EA5E9"/>
              <path d="M25 25L30 35L40 30L35 40L40 50L30 45L25 55L20 45L10 50L15 40L10 30L20 35L25 25Z" fill="#0284C7"/>
            </svg>
          </div>
          <span className="logo-text">SparkleClean</span>
        </Link>
        <nav className="nav-desktop">
          {isAdmin ? (
            <>
              <Link to="/tracking" className="nav-link">Tracking</Link>
              <Link to="/admin" className="nav-link">Admin</Link>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/services" className="nav-link">Services</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
              {isAuthenticated && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
              {isAuthenticated && <Link to="/calendar" className="nav-link">Calendar</Link>}
              {isAuthenticated && <Link to="/tracking" className="nav-link">Tracking</Link>}
            </>
          )}
        </nav>
        <div className="auth-buttons">
          {isAuthenticated ? (
            <button onClick={handleLogout} className="btn btn-primary">Logout</button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      {isMenuOpen && (
        <nav className="nav-mobile">
          {isAdmin ? (
            <>
              <Link to="/tracking" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Tracking</Link>
              <Link to="/admin" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Admin</Link>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/services" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link to="/about" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              {isAuthenticated && <Link to="/dashboard" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
              {isAuthenticated && <Link to="/calendar" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Calendar</Link>}
              {isAuthenticated && <Link to="/tracking" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Tracking</Link>}
            </>
          )}
          {isAuthenticated ? (
            <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="nav-link-mobile logout-btn">Logout</button>
          ) : (
            <>
              <Link to="/login" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/register" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
};

export default Navbar; 
