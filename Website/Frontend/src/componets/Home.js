import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { reviews } from '../utils/api';

const Home = () => {
  const [allReviews, setAllReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Fallback testimonials if no real reviews are available
  const fallbackTestimonials = [
    {
      name: 'Sarah M.',
      role: 'Homeowner',
      avatar: '👩‍🦰',
      text: 'SparkleClean left my house spotless! The team was friendly, on time, and paid attention to every detail. Highly recommended for anyone who wants a truly clean home.'
    },
    {
      name: 'David L.',
      role: 'Office Manager',
      avatar: '👨‍💼',
      text: 'We use SparkleClean for our office every week. They are professional, reliable, and always leave our workspace looking perfect. Our staff loves the fresh environment!'
    },
    {
      name: 'Jessica T.',
      role: 'Renter',
      avatar: '👩‍🎓',
      text: 'I booked a move-out cleaning and got my full deposit back! The cleaners were thorough and efficient. Booking was easy and the results were amazing.'
    },
  ];

  const fetchAllReviews = useCallback(async () => {
    try {
      setReviewsLoading(true);
      const allServiceReviews = [];
      
      // Fetch reviews for all services (using service IDs 1-6)
      for (let serviceId = 1; serviceId <= 6; serviceId++) {
        try {
          const serviceReviews = await reviews.getByService(serviceId);
          if (serviceReviews.reviews && serviceReviews.reviews.length > 0) {
            allServiceReviews.push(...serviceReviews.reviews);
          }
        } catch (error) {
          // Service might not have reviews yet, continue
          console.log(`No reviews for service ${serviceId}`);
        }
      }
      
      // Sort reviews by date (newest first) and take the most recent ones
      const sortedReviews = allServiceReviews
        .sort((a, b) => new Date(b.review_date) - new Date(a.review_date))
        .slice(0, 6); // Show max 6 reviews for home page
      
      setAllReviews(sortedReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setAllReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllReviews();
  }, [fetchAllReviews]);

  // Use real reviews if available, otherwise fallback to static testimonials
  const testimonials = allReviews.length > 0 
    ? allReviews.map((review, index) => ({
        name: review.user_name || 'Anonymous',
        role: 'Customer',
        avatar: ['👩‍🦰', '👨‍💼', '👩‍🎓', '👨‍🔧', '👩‍🌾', '👨‍👩‍👧‍👦'][index % 6],
        text: review.comment,
        rating: review.rating,
        review_date: review.review_date
      }))
    : fallbackTestimonials;

  return (
    <main>
      {/* Hero Section with Realistic Image */}
      <section className="hero" style={{padding: 0, background: 'none'}}>
        <div style={{position: 'relative', width: '100%', height: '420px', overflow: 'hidden'}}>
          <img src="/images/happy-cleaner.jpg" alt="Professional cleaner" style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)'}} />
          <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'white', textAlign: 'center'}}>
            <h1 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>Welcome to SparkleClean</h1>
            <p style={{fontSize: '1.5rem', marginBottom: '2rem', textShadow: '0 2px 8px rgba(0,0,0,0.2)'}}>Your trusted cleaning service. Book now and enjoy a sparkling clean home!</p>
            <div style={{display: 'flex', gap: '1rem'}}>
              <Link to="/services" className="btn btn-primary btn-lg" style={{boxShadow: '0 4px 16px rgba(37,99,235,0.2)'}}>View Services</Link>
              <Link to="/register" className="btn btn-outline btn-lg" style={{color: 'white', border: '2px solid #fff', background: 'rgba(0,0,0,0.2)'}} onMouseOver={e => { e.target.style.background = 'white'; e.target.style.color = '#2563eb'; }} onMouseOut={e => { e.target.style.background = 'rgba(0,0,0,0.2)'; e.target.style.color = 'white'; }}>Book Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight Section with Real Images */}
      <section className="services-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Top Services</h2>
            <p>Professional cleaning for every need. Experience the SparkleClean difference!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="service-card" style={{boxShadow: '0 4px 16px rgba(0,0,0,0.07)'}}>
              <img src="/images/vacuum-cleaning.jpg" alt="Home Cleaning" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '1rem', marginBottom: '1rem'}} />
              <h3>Home Cleaning</h3>
              <p>Thorough, reliable, and eco-friendly cleaning for your home. Let us do the dirty work!</p>
            </div>
            <div className="service-card" style={{boxShadow: '0 4px 16px rgba(0,0,0,0.07)'}}>
              <img src="/images/window-cleaning.jpg" alt="Office Cleaning" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '1rem', marginBottom: '1rem'}} />
              <h3>Office Cleaning</h3>
              <p>Keep your workspace spotless and productive with our flexible office cleaning plans.</p>
            </div>
            <div className="service-card" style={{boxShadow: '0 4px 16px rgba(0,0,0,0.07)'}}>
              <img src="/images/sanitization.jpg" alt="Move In/Out" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '1rem', marginBottom: '1rem'}} />
              <h3>Move In/Out</h3>
              <p>Moving? We'll make sure your old or new place is sparkling clean and ready for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section with Real Image */}
      <section className="about-section">
        <div className="container about-content">
          <div className="about-text">
            <h2>About SparkleClean</h2>
            <p>
              SparkleClean is committed to providing top-quality cleaning services with a personal touch. Our mission is to make your life easier and your spaces shine brighter. With years of experience and a passion for excellence, we treat every home and office as if it were our own.
            </p>
            <ul className="about-features">
              <li>✔️ Trusted & Vetted Cleaners</li>
              <li>✔️ Eco-Friendly Products</li>
              <li>✔️ 100% Satisfaction Guarantee</li>
            </ul>
          </div>
          <div className="about-image">
            <img src="/images/team-supplies.jpg" alt="SparkleClean Team" style={{width: '100%', borderRadius: '1rem', objectFit: 'cover', maxHeight: '320px'}} />
          </div>
        </div>
      </section>

      {/* How It Works Section with Icons */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
            <p>Getting a sparkling clean space is as easy as 1-2-3!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="service-icon" style={{fontSize: '3rem', marginBottom: '1rem'}}>📝</div>
              <h3>1. Book Online</h3>
              <p>Choose your service, pick a date, and book in minutes with our easy online system.</p>
            </div>
            <div className="card text-center">
              <div className="service-icon" style={{fontSize: '3rem', marginBottom: '1rem'}}>🧼</div>
              <h3>2. We Clean</h3>
              <p>Our professional team arrives on time and gets to work, using safe and effective products.</p>
            </div>
            <div className="card text-center">
              <div className="service-icon" style={{fontSize: '3rem', marginBottom: '1rem'}}>✨</div>
              <h3>3. Enjoy</h3>
              <p>Relax and enjoy your sparkling clean home or office—satisfaction guaranteed!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section" style={{background: 'var(--background-light)'}}>
        <div className="container">
          <div className="section-title">
            <h2>What Our Customers Say</h2>
            {reviewsLoading && <p>Loading customer reviews...</p>}
          </div>
          {reviewsLoading ? (
            <div style={{textAlign: 'center', padding: '2rem'}}>
              <div className="loading-spinner">
                <div className="loading"></div>
              </div>
              <p>Loading customer reviews...</p>
            </div>
          ) : testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <div className="card" key={i}>
                  <div style={{fontSize: '1.5rem', color: '#fbbf24', marginBottom: '0.5rem'}}>
                    {[...Array(t.rating || 5)].map((_, index) => (
                      <span key={index}>⭐</span>
                    ))}
                  </div>
                  <p style={{fontStyle: 'italic', marginBottom: '1rem'}}>&ldquo;{t.text}&rdquo;</p>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem'}}>
                    <span style={{fontSize: '2rem'}}>{t.avatar}</span>
                    <div>
                      <div style={{fontWeight: 'bold', color: 'var(--primary-color)'}}>{t.name}</div>
                      <div style={{fontSize: '0.95rem', color: 'var(--text-secondary)'}}>{t.role}</div>
                      {t.review_date && (
                        <div style={{fontSize: '0.8rem', color: 'var(--text-secondary)', opacity: 0.8}}>
                          {new Date(t.review_date).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign: 'center', padding: '2rem'}}>
              <p>No reviews yet. Be the first to share your experience!</p>
              <Link to="/register" className="btn btn-primary" style={{marginTop: '1rem'}}>Book Now & Review</Link>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="hero" style={{padding: '4rem 0', background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)'}}>
        <div className="container hero-content">
          <h2 style={{color: 'white', fontSize: '2.5rem', marginBottom: '1rem'}}>Ready for a Sparkling Clean?</h2>
          <p style={{color: 'white', marginBottom: '2rem'}}>Book your cleaning today and see why so many trust SparkleClean!</p>
          <Link to="/register" className="btn btn-primary btn-lg" style={{background: 'white', color: '#2563eb', border: '2px solid #fff'}}>Book Now</Link>
        </div>
      </section>
    </main>
  );
};

export default Home; 
