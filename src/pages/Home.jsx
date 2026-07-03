import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getServices } from '../services/db';
import ServiceCard from '../components/Services/ServiceCard';
import { ShieldCheck, Clock, ThumbsUp } from 'lucide-react';

const Home = () => {
  const [servicesByCategory, setServicesByCategory] = useState({});

  useEffect(() => {
    const allServices = getServices();
    const grouped = allServices.reduce((acc, service) => {
      if (!acc[service.category]) acc[service.category] = [];
      acc[service.category].push(service);
      return acc;
    }, {});
    setServicesByCategory(grouped);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-center py-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <div className="container py-5 position-relative z-1">
          <h1 className="display-4 fw-bolder mb-4 text-dark">Your Home, Our Priority</h1>
          <p className="lead mb-4 text-secondary col-md-8 mx-auto">Book expert home services from trusted professionals in just a few clicks. Fast, reliable, and premium quality at minimal prices across India.</p>
          <Link to="/services" className="btn btn-primary btn-lg rounded-pill px-5 fw-bold shadow-sm">
            Explore All Services
          </Link>
        </div>
        {/* Background decorative elements */}
        <div className="position-absolute rounded-circle bg-primary opacity-10" style={{ width: '300px', height: '300px', top: '-100px', left: '-100px' }}></div>
        <div className="position-absolute rounded-circle bg-warning opacity-10" style={{ width: '200px', height: '200px', bottom: '-50px', right: '10%' }}></div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="p-4 feature-card transition-all rounded-4 h-100">
                <ShieldCheck size={48} className="text-primary mb-3" />
                <h5 className="fw-bold">Pan-India Availability</h5>
                <p className="text-muted small">We serve across all major cities and pincodes in India.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 feature-card transition-all rounded-4 h-100">
                <Clock size={48} className="text-primary mb-3" />
                <h5 className="fw-bold">Minimal Pricing</h5>
                <p className="text-muted small">Enjoy premium services at highly competitive and affordable rates.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 feature-card transition-all rounded-4 h-100">
                <ThumbsUp size={48} className="text-primary mb-3" />
                <h5 className="fw-bold">Verified Professionals</h5>
                <p className="text-muted small">Every service provider is background-checked and highly trained.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Service Catalog</h2>
            <p className="text-muted">Choose from our wide range of 30+ home services at minimal prices.</p>
          </div>
          
          {Object.entries(servicesByCategory).map(([category, services]) => (
            <div key={category} className="mb-5">
              <h4 className="fw-bold text-dark mb-4 border-bottom pb-2">{category}</h4>
              <div className="row g-4">
                {services.map(service => (
                  <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={service.id}>
                    <ServiceCard service={service} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          
        </div>
      </section>
    </div>
  );
};

export default Home;
