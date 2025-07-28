import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faBroom,
  faBuilding,
  faTruck,
  faTools,
  faWindowMaximize
} from '@fortawesome/free-solid-svg-icons';
import { reviews } from '../utils/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [allReviews, setAllReviews] = useState([]);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const testimonialsScrollRef = useRef(null);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const defaultServices = useMemo(() => [
    {
      id: 1,
      name: 'Residential Cleaning',
      description: 'Complete home cleaning including dusting, vacuuming, mopping, and bathroom sanitization.',
      price: 89.99,
      duration: 120,
      category: 'Residential',
      icon: 'home',
      iconColor: 'blue',
      image: '/images/vacuum-cleaning.jpg'
    },
    {
      id: 2,
      name: 'Deep Cleaning',
      description: 'Intensive cleaning service including baseboards, inside appliances, and detailed scrubbing.',
      price: 149.99,
      duration: 240,
      category: 'Residential',
      icon: 'broom',
      iconColor: 'green',
      image: '/images/sanitization.jpg'
    },
    {
      id: 3,
      name: 'Commercial Cleaning',
      description: 'Professional office cleaning including desks, common areas, and restroom maintenance.',
      price: 199.99,
      duration: 180,
      category: 'Commercial',
      icon: 'building',
      iconColor: 'purple',
      image: '/images/team-supplies.jpg'
    },
    {
      id: 4,
      name: 'Move-in/Move-out Cleaning',
      description: 'Comprehensive cleaning for moving situations, ensuring the space is spotless.',
      price: 179.99,
      duration: 300,
      category: 'Specialized',
      icon: 'truck',
      iconColor: 'lightblue',
      image: '/images/happy-cleaner.jpg'
    },
    {
      id: 5,
      name: 'Post-Construction Cleanup',
      description: 'Specialized cleaning after construction or renovation work.',
      price: 299.99,
      duration: 360,
      category: 'Specialized',
      icon: 'tools',
      iconColor: 'blue',
      image: '/images/vacuum-cleaning.jpg'
    },
    {
      id: 6,
      name: 'Window Cleaning',
      description: 'Professional window cleaning for crystal clear views inside and out.',
      price: 79.99,
      duration: 90,
      category: 'Specialized',
      icon: 'window',
      iconColor: 'green',
      image: '/images/window-cleaning.jpg'
    }
  ], []);

  const fetchServices = useCallback(async () => {
    try {
      // Using mock data instead of API call for now
      // const response = await axios.get('/api/services');
      // setServices(response.data.services);
      
      // Simulate API delay for realistic experience
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use default services as mock data
      setServices(defaultServices);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices(defaultServices);
    } finally {
      setLoading(false);
    }
  }, [defaultServices]);

  const fetchAllReviews = useCallback(async () => {
    try {
      setReviewsLoading(true);
      const allServiceReviews = [];
      
      // Fetch reviews for each service
      for (const service of defaultServices) {
        try {
          const serviceReviews = await reviews.getByService(service.id);
          if (serviceReviews.reviews && serviceReviews.reviews.length > 0) {
            allServiceReviews.push(...serviceReviews.reviews);
          }
        } catch (error) {
          // Service might not have reviews yet, continue
          console.log(`No reviews for service ${service.id}`);
        }
      }
      
      // Sort reviews by date (newest first) and take the most recent ones
      const sortedReviews = allServiceReviews
        .sort((a, b) => new Date(b.review_date) - new Date(a.review_date))
        .slice(0, 10); // Show max 10 reviews
      
      setAllReviews(sortedReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setAllReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  }, [defaultServices]);

  useEffect(() => {
    fetchServices();
    fetchAllReviews();
  }, [fetchServices, fetchAllReviews]);

  const faqData = [
    {
      question: "What types of cleaning services do you offer?",
      answer: "We offer a comprehensive range of cleaning services including regular house cleaning, deep cleaning, office cleaning, move-in/move-out cleaning, post-construction cleanup, and window cleaning. Each service can be customized to meet your specific needs."
    },
    {
      question: "Are your cleaning products safe for pets and children?",
      answer: "Yes, we use eco-friendly, non-toxic cleaning products that are safe for pets and children. Our green cleaning solutions are effective yet gentle, ensuring a healthy environment for your family."
    },
    {
      question: "How do I schedule a cleaning appointment?",
      answer: "You can schedule an appointment through our website by clicking 'Book Now', calling us at (555) 123-4567, or using our online booking form. We offer flexible scheduling to accommodate your busy lifestyle."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require at least 24 hours notice for cancellations. Cancellations made with less than 24 hours notice may be subject to a cancellation fee. We understand that emergencies happen and will work with you on a case-by-case basis."
    },
    {
      question: "Do you provide eco-friendly cleaning options?",
      answer: "Absolutely! We specialize in eco-friendly cleaning solutions. All our products are environmentally safe, biodegradable, and free from harsh chemicals. This approach protects both your family's health and the environment."
    }
  ];

  // Fallback testimonials if no real reviews are available
  const fallbackTestimonials = [
    {
      id: 1,
      rating: 5,
      text: "SparkleClean left my house spotless! The team was friendly, on time, and paid attention to every detail. Highly recommended for anyone who wants a truly clean home.",
      author: "Sarah M.",
      role: "Homeowner",
      avatar: "👩‍🦰"
    },
    {
      id: 2,
      rating: 5,
      text: "We use SparkleClean for our office every week. They are professional, reliable, and always leave our workspace looking perfect. Our staff loves the fresh environment!",
      author: "David L.",
      role: "Office Manager",
      avatar: "👨‍💼"
    },
    {
      id: 3,
      rating: 5,
      text: "I booked a move-out cleaning and got my full deposit back! The cleaners were thorough and efficient. Booking was easy and the results were amazing.",
      author: "Jessica T.",
      role: "Renter",
      avatar: "👩‍🎓"
    },
    {
      id: 4,
      rating: 5,
      text: "The deep cleaning service was incredible. My kitchen and bathrooms have never looked better. I will definitely book again!",
      author: "Michael B.",
      role: "Condo Owner",
      avatar: "👨‍🔧"
    },
    {
      id: 5,
      rating: 5,
      text: "SparkleClean's team was so polite and efficient. They even used eco-friendly products, which I really appreciate!",
      author: "Linda W.",
      role: "Eco-Conscious Customer",
      avatar: "👩‍🌾"
    }
  ];

  // Use real reviews if available, otherwise fallback to static testimonials
  const testimonials = allReviews.length > 0 
    ? allReviews.map((review, index) => ({
        id: review.id,
        rating: review.rating,
        text: review.comment,
        author: review.user_name || 'Anonymous',
        role: 'Customer',
        avatar: ['👩‍🦰', '👨‍💼', '👩‍🎓', '👨‍🔧', '👩‍🌾', '👨‍👩‍👧‍👦', '👩‍💻', '👨‍🏫'][index % 8],
        review_date: review.review_date
      }))
    : fallbackTestimonials;

  const servicesToDisplay = services.length > 0 ? services : defaultServices;

  const getIconBackground = (color) => {
    switch (color) {
      case 'blue':
        return 'var(--primary-color)';
      case 'green':
        return 'var(--accent-green)';
      case 'purple':
        return 'var(--accent-purple)';
      case 'lightblue':
        return 'var(--accent-light-blue)';
      default:
        return 'var(--primary-color)';
    }
  };

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const scrollTestimonialsLeft = () => {
    if (testimonialsScrollRef.current) {
      const cardWidth = 380; // Width of each testimonial card
      const newIndex = Math.max(currentTestimonialIndex - 1, 0);
      setCurrentTestimonialIndex(newIndex);
      testimonialsScrollRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollTestimonialsRight = () => {
    if (testimonialsScrollRef.current) {
      const cardWidth = 380; // Width of each testimonial card
      const maxIndex = Math.max(testimonials.length - 3, 0); // Show 3 cards at once
      const newIndex = Math.min(currentTestimonialIndex + 1, maxIndex);
      setCurrentTestimonialIndex(newIndex);
      testimonialsScrollRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <section className="services-section">
        <div className="container">
          <div className="loading-spinner">
            <div className="loading"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Main Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Professional Cleaning Services</h2>
            <p>
              Choose from our comprehensive range of professional cleaning services 
              tailored to meet your specific needs and exceed your expectations.
            </p>
          </div>

          <div className="services-grid">
            {servicesToDisplay.map((service) => (
              <div key={service.id} className="service-card">
                {service.image && (
                  <div className="service-image">
                    <img src={service.image} alt={service.name} />
                  </div>
                )}
                
                <div 
                  className="service-icon"
                  style={{ backgroundColor: getIconBackground(service.iconColor) }}
                >
                  {service.icon === 'home' && <FontAwesomeIcon icon={faHome} />}
                  {service.icon === 'broom' && <FontAwesomeIcon icon={faBroom} />}
                  {service.icon === 'building' && <FontAwesomeIcon icon={faBuilding} />}
                  {service.icon === 'truck' && <FontAwesomeIcon icon={faTruck} />}
                  {service.icon === 'tools' && <FontAwesomeIcon icon={faTools} />}
                  {service.icon === 'window' && <FontAwesomeIcon icon={faWindowMaximize} />}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-details">
                  <div className="service-price">
                    Starting at ${parseFloat(service.price).toFixed(2)}
                  </div>
                  <div className="service-duration">
                    {Math.floor(service.duration / 60)}h {service.duration % 60}m
                  </div>
                </div>
                <Link to="/booking" className="btn btn-primary">
                  Book Service
                </Link>
              </div>
            ))}
          </div>

          <div className="services-cta">
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Schedule Free Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Professional Cleaning Services Section */}
      <section className="about-services-section">
        <div className="decorative-blob"></div>
        <div className="container">
          <div className="about-services-content">
            <div className="about-services-text">
              <div className="section-badge">About Our Services</div>
              <h2>Professional Cleaning Services You Can Trust</h2>
              <p>
                We provide comprehensive cleaning services without 
                letting budget constraints affect the quality of 
                our work.
              </p>
              <div className="features-list">
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Experienced & Professional Staff</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>100% Satisfaction Guarantee</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Eco-Friendly Cleaning Products</span>
                </div>
              </div>
              <div className="cta-section">
                <Link to="/booking" className="btn btn-primary">Book Now</Link>
                <div className="phone-cta">
                  <span className="phone-label">Call Us Anytime</span>
                  <span className="phone-number">+1 555-123-4567</span>
                </div>
              </div>
            </div>
            <div className="about-services-image">
              <img 
                src="/images/team-supplies.jpg" 
                alt="Professional cleaning team with supplies"
                className="about-services-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-title">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about our services</p>
          </div>
          <div className="faq-container">
            {faqData.map((faq, index) => (
              <div key={index} className="faq-item">
                <button 
                  className={`faq-question ${activeAccordion === index ? 'active' : ''}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {activeAccordion === index ? '−' : '+'}
                  </span>
                </button>
                <div className={`faq-answer ${activeAccordion === index ? 'active' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-header">
            <div className="section-badge-testimonials">Client Feedback</div>
            <div className="section-title">
              <h2>What They Say After Using Our Service</h2>
              <p>Hear from our satisfied customers about their experience</p>
            </div>
            {!reviewsLoading && testimonials.length > 0 && (
              <div className="testimonials-navigation">
                <button 
                  className={`nav-arrow nav-left ${currentTestimonialIndex === 0 ? 'disabled' : ''}`}
                  onClick={scrollTestimonialsLeft}
                  disabled={currentTestimonialIndex === 0}
                >
                  ←
                </button>
                <button 
                  className={`nav-arrow nav-right ${currentTestimonialIndex >= testimonials.length - 3 ? 'disabled' : ''}`}
                  onClick={scrollTestimonialsRight}
                  disabled={currentTestimonialIndex >= testimonials.length - 3}
                >
                  →
                </button>
              </div>
            )}
          </div>
          <div className="testimonials-carousel-container">
            {reviewsLoading ? (
              <div className="testimonials-loading">
                <div className="loading-spinner">
                  <div className="loading"></div>
                </div>
                <p>Loading customer reviews...</p>
              </div>
            ) : testimonials.length > 0 ? (
              <div className="testimonials-carousel" ref={testimonialsScrollRef}>
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-card">
                    <div className="testimonial-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="star">⭐</span>
                      ))}
                    </div>
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-author">
                      <div className="author-avatar">{testimonial.avatar}</div>
                      <div className="author-info">
                        <h4>{testimonial.author}</h4>
                        <p>{testimonial.role}</p>
                        {testimonial.review_date && (
                          <small className="review-date">
                            {new Date(testimonial.review_date).toLocaleDateString()}
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-reviews-message">
                <p>No reviews yet. Be the first to share your experience!</p>
                <Link to="/register" className="btn btn-primary">Book Now & Review</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        .services-section {
          padding: 5rem 0;
          background: #f8fafc;
        }

        .section-title {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .section-title p {
          font-size: 1.125rem;
          color: #64748b;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
          align-items: stretch;
        }

        .service-card {
          background: white;
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .service-icon {
          width: 4rem;
          height: 4rem;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 1.5rem;
        }

        .service-card h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 1rem;
          min-height: 2em;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-card p {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          flex-grow: 1;
          display: flex;
          align-items: flex-start;
          text-align: center;
          min-height: 4.8em;
        }

        .service-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding: 1rem 1.2rem;
          background: #f1f5f9;
          border-radius: 0.5rem;
          margin-top: auto;
        }

        .service-price {
          font-size: 1.125rem;
          font-weight: 600;
          color: #2563eb;
          flex: 1;
          text-align: left;
        }

        .service-duration {
          color: #64748b;
          font-size: 0.875rem;
          flex: 1;
          text-align: right;
        }

        .btn {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          margin-top: 0.5rem;
        }

        .btn-primary {
          background: #2563eb;
          color: white;
          border: 2px solid #2563eb;
        }

        .btn-primary:hover {
          background: #1d4ed8;
          border-color: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .btn-secondary {
          background: transparent;
          color: #2563eb;
          border-color: #2563eb;
        }

        .btn-secondary:hover {
          background: #2563eb;
          color: white;
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.125rem;
        }

        .services-cta {
          text-align: center;
        }

        .service-image {
          margin: -2rem -2rem 1.5rem -2rem;
          height: 200px;
          overflow: hidden;
          border-radius: 1rem 1rem 0 0;
        }

        .service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .service-card:hover .service-image img {
          transform: scale(1.05);
        }

        /* About Services Section */
        .about-services-section {
          padding: 6rem 0;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }

        .decorative-blob {
          position: absolute;
          top: -50px;
          left: 10%;
          width: 300px;
          height: 200px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(245, 247, 250, 0.9));
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          animation: float 6s ease-in-out infinite;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          z-index: 0;
        }

        .decorative-blob::before {
          content: '';
          position: absolute;
          top: 30px;
          right: 40px;
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(59, 130, 246, 0.05));
          border-radius: 50% 30% 70% 40%;
          animation: float 8s ease-in-out infinite reverse;
        }

        .decorative-blob::after {
          content: '';
          position: absolute;
          bottom: 20px;
          left: 20px;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.05));
          border-radius: 40% 60% 30% 70%;
          animation: float 10s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          }
          33% { 
            transform: translateY(-10px) rotate(1deg); 
            border-radius: 50% 60% 40% 30% / 50% 40% 60% 30%;
          }
          66% { 
            transform: translateY(-5px) rotate(-1deg); 
            border-radius: 40% 50% 60% 40% / 40% 60% 50% 40%;
          }
        }

        .about-services-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .section-badge {
          display: inline-block;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: var(--radius-lg);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
        }

        .about-services-text h2 {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 2rem;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .about-services-text p {
          font-size: 1.125rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
          line-height: 1.8;
        }

        .features-list {
          margin-bottom: 3rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .feature-icon {
          color: var(--accent-green);
          font-weight: bold;
          margin-right: 1rem;
          font-size: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 1.5rem;
          height: 1.5rem;
        }

        .cta-section {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .phone-cta {
          display: flex;
          flex-direction: column;
        }

        .phone-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
        }

        .phone-number {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .about-services-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .about-services-img {
          width: 400px;
          height: 300px;
          object-fit: cover;
          border-radius: var(--radius-xl);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        /* FAQ Section */
        .faq-section {
          padding: 6rem 0;
          background: var(--background);
        }

        .faq-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .faq-item {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          border-radius: var(--radius-xl);
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          overflow: hidden;
        }

        .faq-question {
          width: 100%;
          padding: 2rem;
          background: none;
          border: none;
          text-align: left;
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
        }

        .faq-question:hover {
          background: rgba(37, 99, 235, 0.05);
        }

        .faq-question.active {
          background: rgba(37, 99, 235, 0.1);
        }

        .faq-icon {
          font-size: 1.5rem;
          font-weight: 300;
          color: var(--primary-color);
          transition: transform 0.3s ease;
        }

        .faq-question.active .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-answer.active {
          max-height: 200px;
        }

        .faq-answer p {
          padding: 0 2rem 2rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin: 0;
        }

        /* Testimonials Carousel Section */
        .testimonials-section {
          padding: 6rem 0;
          background: var(--background-light);
          overflow: hidden;
        }

        .testimonials-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 3rem;
        }

        .section-badge-testimonials {
          background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: var(--radius-lg);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1rem;
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
          display: inline-block;
        }

        .testimonials-navigation {
          display: flex;
          gap: 1rem;
        }

        .nav-arrow {
          width: 3rem;
          height: 3rem;
          border: none;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
          color: white;
          font-size: 1.25rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
        }

        .nav-arrow:hover:not(.disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
        }

        .nav-arrow.disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: #94a3b8;
          box-shadow: none;
        }

        .testimonials-carousel-container {
          position: relative;
          overflow: hidden;
          margin-bottom: 3rem;
        }

        .testimonials-carousel {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding: 1rem 0;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .testimonials-carousel::-webkit-scrollbar {
          display: none;
        }

        .testimonial-card {
          min-width: 360px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border-radius: var(--radius-xl);
          padding: 2.5rem 2rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .testimonial-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-color), var(--accent-green), var(--accent-purple));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .testimonial-card:hover::before {
          opacity: 1;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          background: rgba(255, 255, 255, 0.95);
        }

        .testimonial-rating {
          margin-bottom: 1.5rem;
        }

        .star {
          font-size: 1.25rem;
          margin-right: 0.25rem;
        }

        .testimonial-text {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .author-avatar {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
        }

        .author-info h4 {
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          font-size: 0.95rem;
        }

        .author-info p {
          color: var(--text-secondary);
          font-size: 0.8rem;
          margin: 0;
        }

        .review-date {
          color: var(--text-secondary);
          font-size: 0.75rem;
          opacity: 0.8;
          margin-top: 0.25rem;
          display: block;
        }

        .testimonials-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 0;
          text-align: center;
        }

        .testimonials-loading .loading-spinner {
          margin-bottom: 1rem;
        }

        .testimonials-loading p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .no-reviews-message {
          text-align: center;
          padding: 4rem 0;
          background: rgba(255, 255, 255, 0.8);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .no-reviews-message p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }

        .no-reviews-message .btn {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background: var(--primary-color);
          color: white;
          text-decoration: none;
          border-radius: var(--radius-lg);
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .no-reviews-message .btn:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .about-services-content {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }

          .about-services-text h2 {
            font-size: 2.5rem;
          }

          .cta-section {
            flex-direction: column;
            gap: 1.5rem;
          }

          .about-services-img {
            width: 100%;
            max-width: 350px;
            height: 250px;
          }

          .faq-question {
            padding: 1.5rem;
            font-size: 1rem;
          }

          .testimonials-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 2rem;
          }

          .testimonial-card {
            min-width: 300px;
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </>
  );
};

export default Services; 
