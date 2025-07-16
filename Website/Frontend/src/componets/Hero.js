import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">✨</span>
              Trusted and Reliable
            </div>
            <h1>Professional Cleaning Services</h1>
            <p className="hero-subtitle">
              Transform your space with our premium cleaning services. We provide comprehensive 
              cleaning solutions for homes and offices with trained professionals and eco-friendly products.
            </p>
            <div className="hero-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Licensed, Bonded & Insured</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Trained & Skilled Staff</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary btn-lg">
                Book Service
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Get Quote
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img 
                src="/images/happy-cleaner.jpg" 
                alt="Professional cleaning team member with cleaning supplies"
                className="hero-img"
              />
              <div className="floating-card">
                <div className="card-icon">🏆</div>
                <div className="card-content">
                  <h4>Premium Service</h4>
                  <p>Trusted by 1000+ customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 6rem 0 4rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="%23ffffff" opacity="0.1"/><circle cx="90" cy="40" r="0.5" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          pointer-events: none;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .badge-icon {
          font-size: 1rem;
        }

        .hero-text h1 {
          font-size: 3.5rem;
          font-weight: 800;
          color: white;
          line-height: 1.1;
          margin-bottom: 2rem;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.7;
          margin-bottom: 2.5rem;
          font-weight: 400;
        }

        .hero-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 500;
          color: white;
          font-size: 1rem;
        }

        .feature-icon {
          background: #10b981;
          color: white;
          border-radius: 50%;
          width: 1.5rem;
          height: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
        }

        .btn {
          padding: 1rem 2.5rem;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 2px solid transparent;
          min-width: 160px;
        }

        .btn-primary {
          background: white;
          color: #2563eb;
          border-color: white;
        }

        .btn-primary:hover {
          background: #f8fafc;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border-color: rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .image-container {
          position: relative;
          width: 100%;
          max-width: 500px;
        }

        .hero-img {
          width: 100%;
          height: 500px;
          object-fit: cover;
          border-radius: 24px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
          border: 3px solid rgba(255, 255, 255, 0.2);
        }

        .floating-card {
          position: absolute;
          bottom: 2rem;
          left: -2rem;
          background: white;
          padding: 1.5rem;
          border-radius: 16px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 1rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation: float 6s ease-in-out infinite;
        }

        .card-icon {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          width: 3rem;
          height: 3rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-content h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }

        .card-content p {
          font-size: 0.875rem;
          color: #64748b;
          margin: 0;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @media (max-width: 768px) {
          .hero {
            padding: 8rem 0 4rem;
            min-height: auto;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }

          .hero-text h1 {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.125rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
            gap: 1rem;
          }

          .btn {
            width: 100%;
            max-width: 300px;
          }

          .hero-features {
            align-items: center;
          }

          .hero-img {
            height: 400px;
          }

          .floating-card {
            left: 1rem;
            bottom: 1rem;
            padding: 1rem;
          }

          .card-icon {
            width: 2.5rem;
            height: 2.5rem;
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero; 