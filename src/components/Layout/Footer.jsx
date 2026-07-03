import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-light pt-5 pb-3 border-top mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="d-flex align-items-center mb-3 text-primary">
              <Home className="me-2" size={24} />
              <h5 className="fw-bold mb-0">Home Hive</h5>
            </div>
            <p className="text-muted small">
              Your one-stop destination for premium home services. We connect you with verified professionals for all your home needs.
            </p>
          </div>
          <div className="col-lg-2 col-md-4 mb-4">
            <h6 className="fw-bold">Services</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/services" className="text-muted text-decoration-none">Cleaning</Link></li>
              <li className="mb-2"><Link to="/services" className="text-muted text-decoration-none">Maintenance</Link></li>
              <li className="mb-2"><Link to="/services" className="text-muted text-decoration-none">Appliance Repair</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4 mb-4">
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/about" className="text-muted text-decoration-none">About Us</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
              <li className="mb-2"><Link to="/privacy" className="text-muted text-decoration-none">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4 mb-4">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted text-decoration-none">Facebook</a>
              <a href="#" className="text-muted text-decoration-none">Twitter</a>
              <a href="#" className="text-muted text-decoration-none">Instagram</a>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-center text-muted small">
          &copy; {new Date().getFullYear()} Home Hive Service Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
