import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getCustomerBookings, getServiceById, updateBookingStatus } from '../services/db';
import { Link } from 'react-router-dom';

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = () => {
    const myBookings = getCustomerBookings(user.id);
    const enriched = myBookings.map(b => ({
      ...b,
      service: getServiceById(b.serviceId)
    }));
    setBookings(enriched.reverse());
  };

  const handleCancel = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      updateBookingStatus(bookingId, 'Cancelled');
      loadBookings();
    }
  };

  if (!user) return null;

  return (
    <div className="container py-5 flex-grow-1">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold">My Bookings</h2>
          <p className="text-muted mb-0">View and manage your service appointments.</p>
        </div>
        <Link to="/customer/dashboard" className="btn btn-outline-primary rounded-pill px-4">Back to Dashboard</Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          {bookings.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <p>You haven't booked any services yet.</p>
              <Link to="/services" className="btn btn-primary rounded-pill px-4 mt-3">Book a Service</Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td>
                        <div className="fw-medium">{b.service?.name}</div>
                        <small className="text-muted">{b.service?.category}</small>
                      </td>
                      <td>{new Date(b.dateCreated).toLocaleDateString()}</td>
                      <td className="text-muted small">{b.location || 'N/A'}</td>
                      <td>
                        <span className={`badge ${
                          b.status === 'Pending' ? 'bg-warning text-dark' : 
                          b.status === 'Completed' ? 'bg-success' : 
                          b.status === 'Cancelled' ? 'bg-danger' : 'bg-primary'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="fw-medium">₹{b.service?.price}</td>
                      <td>
                        {b.status === 'Pending' && (
                          <button 
                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                            onClick={() => handleCancel(b.id)}
                          >
                            Cancel
                          </button>
                        )}
                        {b.status === 'Cancelled' && <span className="text-muted small">N/A</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
