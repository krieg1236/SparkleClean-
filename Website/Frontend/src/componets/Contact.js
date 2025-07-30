import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Mock form submission - simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save to localStorage for demonstration
      const contactMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      const newMessage = {
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toISOString()
      };
      contactMessages.push(newMessage);
      localStorage.setItem('contactMessages', JSON.stringify(contactMessages));
      
      // Show success message
      alert('✅ Thank you for your message! We will get back to you within 24 hours.');
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      alert('❌ Failed to send message. Please try again.');
    }
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Ready to book a cleaning service or have questions? We'd love to hear from you!</p>
        </div>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Reach out to us through any of the following methods:</p>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>(555) 123-4567</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>info@sparkleclean.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>123 Sparkle Street<br />Clean City, CC 12345</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🕒</span>
              <div>
                <h4>Hours</h4>
                <p>Mon–Fri: 8AM–6PM<br />Sat: 9AM–4PM<br />Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          padding: 60px 20px;
          background: #f5f9fc;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .section-header h2 {
          font-size: 32px;
          color: #003355;
        }

        .section-header p {
          font-size: 16px;
          color: #555;
        }

        .contact-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 40px;
        }

        .contact-info {
          flex: 1;
          min-width: 300px;
        }

        .info-item {
          display: flex;
          margin-bottom: 20px;
        }

        .info-icon {
          font-size: 20px;
          margin-right: 12px;
        }

        .contact-form {
          flex: 1;
          min-width: 300px;
          background: #fff;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .form-row {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .form-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
        }

        .form-group label {
          margin-bottom: 5px;
          color: #003355;
          font-weight: 500;
        }

        .form-group input,
        .form-group textarea {
          padding: 10px;
          font-size: 14px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .submit-btn {
          background-color: #007bdc;
          color: white;
          padding: 12px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
        }

        .submit-btn:hover {
          background-color: #005fa3;
        }

        @media (max-width: 768px) {
          .contact-grid {
            flex-direction: column;
          }

          .form-row {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
