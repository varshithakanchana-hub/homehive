import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bolder">Contact Us</h1>
        <p className="text-muted">We'd love to hear from you. Get in touch with our support team.</p>
      </div>

      <div className="row g-5">
        <div className="col-md-5">
          <div className="card border-0 shadow-sm rounded-4 h-100 bg-primary text-white">
            <div className="card-body p-5">
              <h4 className="fw-bold mb-4">Contact Information</h4>
              <p className="mb-4 opacity-75">Fill up the form and our team will get back to you within 24 hours.</p>
              
              <div className="d-flex align-items-center mb-4">
                <Phone className="me-3" size={24} />
                <span>+91 1800 123 4567</span>
              </div>
              <div className="d-flex align-items-center mb-4">
                <Mail className="me-3" size={24} />
                <span>support@homehive.in</span>
              </div>
              <div className="d-flex align-items-center mb-4">
                <MapPin className="me-3 flex-shrink-0" size={24} />
                <span>123, Hive Business Park, HSR Layout, Bengaluru, Karnataka 560102</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-5">
              {submitted ? (
                <div className="alert alert-success d-flex align-items-center rounded-3 p-4">
                  <Send className="me-3" />
                  <div>
                    <h5 className="fw-bold mb-1">Message Sent!</h5>
                    <p className="mb-0 small">Thank you for reaching out. We will get back to you soon.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-medium">First Name</label>
                      <input type="text" className="form-control rounded-pill px-3" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-medium">Last Name</label>
                      <input type="text" className="form-control rounded-pill px-3" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-medium">Email Address</label>
                      <input type="email" className="form-control rounded-pill px-3" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-medium">Message</label>
                      <textarea className="form-control rounded-4 px-3 py-2" rows="4" required></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold w-100">Send Message</button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
