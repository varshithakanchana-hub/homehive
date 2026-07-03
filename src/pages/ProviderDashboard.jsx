import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getProviderBookings, getServiceById, updateBookingStatus } from '../services/db';

const ProviderDashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = () => {
    const allBookings = getProviderBookings(user.id);
    const enriched = allBookings.map(b => ({
      ...b,
      service: getServiceById(b.serviceId)
    }));
    setBookings(enriched.reverse());
  };

  const handleStatusChange = (bookingId, newStatus) => {
    updateBookingStatus(bookingId, newStatus);
    loadBookings();
  };

  if (!user) return null;

  return (
    <div className="container py-5 flex-grow-1">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold">Welcome, {user.name}</h2>
          <p className="text-muted mb-0">Provider Dashboard</p>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-4">Assigned Jobs</h5>
          {bookings.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <p>No jobs assigned to you yet.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Job ID</th>
                    <th>Service</th>
                    <th>Customer ID</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td className="text-muted small">{b.id}</td>
                      <td>
                        <div className="fw-medium">{b.service?.name}</div>
                      </td>
                      <td className="text-muted small">{b.customerId}</td>
                      <td>{new Date(b.dateCreated).toLocaleDateString()}</td>
                      <td className="text-muted small">{b.location || 'N/A'}</td>
                      <td>
                        <span className={`badge ${b.status === 'Pending' ? 'bg-warning text-dark' : b.status === 'Completed' ? 'bg-success' : 'bg-primary'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td>
                        {b.status === 'Pending' && (
                          <button 
                            className="btn btn-sm btn-primary rounded-pill px-3"
                            onClick={() => handleStatusChange(b.id, 'Confirmed')}
                          >
                            Accept
                          </button>
                        )}
                        {b.status === 'Confirmed' && (
                          <button 
                            className="btn btn-sm btn-success rounded-pill px-3"
                            onClick={() => handleStatusChange(b.id, 'Completed')}
                          >
                            Mark Completed
                          </button>
                        )}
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

export default ProviderDashboard;
