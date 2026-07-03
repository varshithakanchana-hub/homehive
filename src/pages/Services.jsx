import React, { useEffect, useState } from 'react';
import { getServices } from '../services/db';
import ServiceCard from '../components/Services/ServiceCard';
import { Search, Filter } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    setServices(getServices());
  }, []);

  const categories = ['All', ...new Set(getServices().map(s => s.category))];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Our Services</h2>
        <p className="text-muted">Find the right professional for your needs.</p>
      </div>

      <div className="row mb-5 justify-content-center">
        <div className="col-md-6 mb-3 mb-md-0 position-relative">
          <Search className="position-absolute text-muted" size={20} style={{ left: '25px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            className="form-control rounded-pill shadow-sm ps-5 py-2" 
            placeholder="Search services (e.g. Electrician)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4 position-relative">
          <Filter className="position-absolute text-muted" size={20} style={{ left: '25px', top: '50%', transform: 'translateY(-50%)' }} />
          <select 
            className="form-select rounded-pill shadow-sm ps-5 py-2 text-muted"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-4">
        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={service.id}>
              <ServiceCard service={service} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center text-muted py-5">
            <h5>No services found matching your criteria.</h5>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
