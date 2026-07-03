import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, TrendingDown } from 'lucide-react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center text-center mb-5">
        <div className="col-md-8">
          <h1 className="fw-bolder mb-3">About Home Hive</h1>
          <p className="lead text-muted">
            We're on a mission to organize the home services industry in India and make premium services affordable for everyone.
          </p>
        </div>
      </div>

      <div className="row g-5 mb-5 align-items-center">
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop" alt="Home Cleaning" className="img-fluid rounded-4 shadow" />
        </div>
        <div className="col-md-6">
          <h3 className="fw-bold mb-3">Why we started</h3>
          <p className="text-muted">
            Finding reliable, punctual, and transparently priced home services has always been a challenge. Home Hive was born out of the need to bridge the gap between skilled professionals and homeowners seeking hassle-free experiences.
          </p>
          <p className="text-muted">
            Today, we are India's fastest-growing network of verified service professionals, offering everything from basic maintenance to premium salon services right at your doorstep.
          </p>
        </div>
      </div>

      <div className="row text-center g-4 py-5 bg-light rounded-4 mb-5">
        <div className="col-md-4">
          <MapPin size={48} className="text-primary mb-3" />
          <h4 className="fw-bold">Pan-India Reach</h4>
          <p className="text-muted small px-3">We operate across all major Indian cities and thousands of pincodes.</p>
        </div>
        <div className="col-md-4">
          <TrendingDown size={48} className="text-primary mb-3" />
          <h4 className="fw-bold">Minimal Pricing</h4>
          <p className="text-muted small px-3">By cutting out the middlemen, we ensure you pay the lowest possible market prices.</p>
        </div>
        <div className="col-md-4">
          <ShieldCheck size={48} className="text-primary mb-3" />
          <h4 className="fw-bold">Verified Experts</h4>
          <p className="text-muted small px-3">Every professional goes through strict background checks and training.</p>
        </div>
      </div>

      <div className="text-center pb-4">
        <h3 className="fw-bold mb-4">Ready to experience the best?</h3>
        <Link to="/services" className="btn btn-primary rounded-pill px-5 py-2 fw-bold">Explore Our Services</Link>
      </div>
    </div>
  );
};

export default About;
