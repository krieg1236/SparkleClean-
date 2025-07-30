import React from 'react';

const founders = [
  {
    name: 'Khun Pyae',
    role: 'Founder & CEO',
    image: '/images/founder1.jpg',
    description: 'Visionary leader with a passion for excellence.'
  },
  {
    name: 'Min Khant',
    role: 'Co-Founder & Operations Manager',
    image: '/images/founder2.jpg',
    description: 'Expert in operational efficiency and customer service.'
  },
  {
    name: 'Naing',
    role: 'Co-Founder & Quality Director',
    image: '/images/founder3.jpg',
    description: 'Ensures the highest standards in every cleaning project.'
  },
  {
    name: 'Nang',
    role: 'Co-Founder & Business Development',
    image: '/images/founder4.jpg',
    description: 'Drives growth and builds lasting client relationships.'
  }
];

const About = () => (
  <section className="about-section">
    {/* Hero Section */}
    <div className="about-hero inspired-hero">
      <div className="container hero-flex">
        <div className="hero-text">
          <h1>Tell us what you need.<br />We'll handle the rest.</h1>
          <p className="hero-sub">We offer a range of impeccable cleaning services with a solid team of highly trained staff members. Environmentally conscious. 100% satisfaction guaranteed.</p>
          <a href="/contact" className="btn btn-primary btn-lg">Get an Estimate</a>
        </div>
        <div className="hero-image">
          <img src="/images/team-supplies.jpg" alt="SparkleClean Team at Work" className="main-image" />
        </div>
      </div>
    </div>

    {/* Guarantee & Values Section */}
    <div className="guarantee-section">
      <div className="container guarantee-flex">
        <div className="guarantee-text">
          <h2>We guarantee our work.</h2>
          <p>We're a dependable organization with an excellent reputation and references. Our rates are reasonable and affordable. We want to make sure your expectations are not only met, but exceeded. If you're not happy with our work, we'll fix it and make it right. Happy customers = Happy SparkleClean.</p>
        </div>
        <div className="guarantee-image">
          <img src="/images/happy-cleaner.jpg" alt="Happy Cleaner Guarantee" />
        </div>
      </div>
    </div>

    {/* Pet & Eco-Friendly Section */}
    <div className="pet-eco-section">
      <div className="container pet-eco-flex">
        <div className="pet-eco-icon">🐾</div>
        <div className="pet-eco-text">
          <h3>Don't worry about your furry friends.</h3>
          <p>We care about your pets and use eco-friendly, non-toxic cleaning products. Our cleaners are comfortable around household animals and will happily follow your instructions regarding your furry loved ones.</p>
        </div>
        <div className="pet-eco-icon">🌱</div>
        <div className="pet-eco-text">
          <h3>Environmentally Conscious</h3>
          <p>We specialize in eco-friendly cleaning solutions. All our products are environmentally safe, biodegradable, and free from harsh chemicals—protecting your family and the environment.</p>
        </div>
      </div>
    </div>

    {/* Founders Section */}
    <div className="founders-section">
      <div className="container founders-flex">
        <div className="section-title">
          <h2>Meet the Founders of SparkleClean</h2>
          <p>Our leadership team is dedicated to ensuring your home and business shines with cleanliness and care.</p>
        </div>
        <div className="founders-grid">
          {founders.map((founder, idx) => (
            <div className="founder-card" key={idx}>
              <img src={founder.image} alt={founder.name} className="founder-img" />
              <h3>{founder.name}</h3>
              <p className="role">{founder.role}</p>
              <p className="description">{founder.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <style jsx>{`
      .about-section { background: #f8fafc; margin-top: 0 !important; padding-top: 0 !important; }
      .inspired-hero { background: #fff; padding: 0 0 2rem !important; margin-top: 0 !important; }
      .hero-flex { display: flex; align-items: center; gap: 3rem; }
      .hero-text { flex: 2; }
      .hero-text h1 { font-size: 2.5rem; font-weight: 800; color: #2563eb; margin-bottom: 1.2rem; }
      .hero-sub { color: #64748b; font-size: 1.2rem; margin-bottom: 2rem; }
      .hero-image { flex: 1; }
      .main-image { width: 100%; border-radius: 1.2rem; box-shadow: 0 2px 16px rgba(37,99,235,0.08); }
      .guarantee-section { background: #e0f2fe; padding: 2.5rem 0; }
      .guarantee-flex { display: flex; align-items: center; gap: 2.5rem; }
      .guarantee-text { flex: 2; }
      .guarantee-image { flex: 1; }
      .guarantee-image img { width: 100%; border-radius: 1.2rem; }
      .pet-eco-section { background: #fff; padding: 2.5rem 0; }
      .pet-eco-flex { display: flex; align-items: flex-start; gap: 2.5rem; flex-wrap: wrap; }
      .pet-eco-icon { font-size: 2.5rem; margin-right: 0.5rem; }
      .pet-eco-text { flex: 1; min-width: 220px; }
      .founders-section { background: #f8fafc; padding: 2.5rem 0 0.5rem; }
      .founders-flex { display: flex; flex-direction: column; align-items: center; }
      .section-title { text-align: center; margin-bottom: 2rem; }
      .founders-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; width: 100%; max-width: 900px; margin: 0 auto; }
      .founder-card { background: #fff; border-radius: 1.2rem; box-shadow: 0 2px 16px rgba(37,99,235,0.04); padding: 2rem 1.5rem; text-align: center; }
      .founder-img { width: 90px; height: 90px; object-fit: cover; border-radius: 50%; margin-bottom: 1rem; border: 3px solid #e0f2fe; }
      .founder-card h3 { font-size: 1.2rem; font-weight: 700; color: #2563eb; margin-bottom: 0.2rem; }
      .role { color: #64748b; font-size: 1rem; margin-bottom: 0.3rem; }
      .description { color: #64748b; font-size: 0.98rem; }
      @media (max-width: 900px) {
        .hero-flex, .guarantee-flex { flex-direction: column; gap: 1.5rem; }
        .hero-image, .guarantee-image { width: 100%; }
        .founders-grid { grid-template-columns: 1fr; }
      }
    `}</style>
  </section>
);

export default About; 
