import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service }) => {
  const IconComponent = Icons[service.icon] || Icons.Wrench;

  return (
    <div className="card h-100 border-0 shadow-sm service-card text-center p-3">
      <div className="card-body d-flex flex-column align-items-center">
        <div className="icon-wrapper bg-light rounded-circle p-3 mb-3 text-primary d-inline-flex">
          <IconComponent size={32} />
        </div>
        <h5 className="card-title fw-bold mb-2">{service.name}</h5>
        <span className="badge bg-secondary bg-opacity-25 text-dark mb-2">{service.category}</span>
        <p className="card-text text-muted small flex-grow-1">{service.description}</p>
        <h6 className="fw-bold text-primary mb-3">₹{service.price} / session</h6>
        <Link to={`/book/${service.id}`} className="btn btn-outline-primary btn-sm rounded-pill w-100 mt-auto stretched-link">
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
