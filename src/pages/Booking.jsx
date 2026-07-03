import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById, createBooking } from '../services/db';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle, MapPin } from 'lucide-react';

const Booking = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const s = getServiceById(id);
    if (s) setService(s);
  }, [id]);

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      createBooking({
        serviceId: id,
        customerId: user.id,
        location: location
      });
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/customer/dashboard');
      }, 2000);
    }, 1500);
  };

  if (!service) return <div className="container py-5 text-center flex-grow-1">Service not found</div>;

  if (success) {
    return (
      <div className="container py-5 text-center d-flex flex-column justify-content-center align-items-center flex-grow-1">
        <CheckCircle size={64} className="text-success mb-3" />
        <h2 className="fw-bold">Booking Confirmed!</h2>
        <p className="text-muted">Our provider will reach your location: {location}</p>
        <p className="text-muted small">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container py-5 flex-grow-1 d-flex justify-content-center align-items-center">
      <div className="row justify-content-center w-100">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-5">
              <h3 className="fw-bold mb-4">Book Service</h3>
              <div className="d-flex justify-content-between border-bottom pb-3 mb-3">
                <div>
                  <h5 className="fw-bold mb-1">{service.name}</h5>
                  <span className="badge bg-secondary bg-opacity-25 text-dark">{service.category}</span>
                </div>
                <div className="text-end">
                  <h4 className="fw-bold text-primary mb-0">₹{service.price}</h4>
                  <small className="text-muted">minimal price per session</small>
                </div>
              </div>
              <p className="text-muted mb-4">{service.description}</p>
              
              <div className="mb-4">
                <label className="form-label fw-bold d-flex align-items-center">
                  <MapPin size={18} className="text-primary me-2" />
                  Service Location
                </label>
                <input 
                  type="text" 
                  className="form-control rounded-pill px-4" 
                  placeholder="Enter full address, city, or pincode (Anywhere in India)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
                <small className="text-muted mt-2 d-block">Available Pan-India. Providers will travel to your location.</small>
              </div>

              <div className="alert alert-info small rounded-3 mb-4">
                Payment will be collected after the service is completed.
              </div>

              <button 
                className="btn btn-primary w-100 rounded-pill fw-bold py-2"
                onClick={handleBooking}
                disabled={loading || !location.trim()}
              >
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
