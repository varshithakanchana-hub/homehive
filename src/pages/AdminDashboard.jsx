import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getAllUsers, getBookings, getServices, getServiceById } from '../services/db';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (user && user.role === 'admin') {
      setUsers(getAllUsers());
      setServices(getServices());
      
      const allBookings = getBookings();
      const enriched = allBookings.map(b => ({
        ...b,
        service: getServiceById(b.serviceId)
      }));
      setBookings(enriched.reverse());
    }
  }, [user]);

  if (!user || user.role !== 'admin') return <div className="container py-5 text-center flex-grow-1">Access Denied</div>;

  return (
    <div className="container py-5 flex-grow-1">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>
      
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white border-0 shadow-sm rounded-4 mb-3">
            <div className="card-body">
              <h6 className="card-title opacity-75">Total Users</h6>
              <h2 className="fw-bold">{users.length}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white border-0 shadow-sm rounded-4 mb-3">
            <div className="card-body">
              <h6 className="card-title opacity-75">Total Bookings</h6>
              <h2 className="fw-bold">{bookings.length}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-info text-white border-0 shadow-sm rounded-4 mb-3">
            <div className="card-body">
              <h6 className="card-title opacity-75">Total Services</h6>
              <h2 className="fw-bold">{services.length}</h2>
            </div>
          </div>
        </div>
      </div>

      <ul className="nav nav-tabs mb-4 border-bottom-0">
        <li className="nav-item me-2">
          <button className={`nav-link rounded-top-3 ${activeTab === 'bookings' ? 'active fw-bold border-bottom-0 shadow-sm' : 'bg-light text-muted'}`} onClick={() => setActiveTab('bookings')}>Bookings</button>
        </li>
        <li className="nav-item">
          <button className={`nav-link rounded-top-3 ${activeTab === 'users' ? 'active fw-bold border-bottom-0 shadow-sm' : 'bg-light text-muted'}`} onClick={() => setActiveTab('users')}>Users</button>
        </li>
      </ul>

      <div className="card border-0 shadow-sm rounded-4 rounded-top-0 rounded-end-4" style={{borderTopLeftRadius: activeTab === 'bookings' ? '0 !important' : 'var(--bs-border-radius-xl)'}}>
        <div className="card-body p-4">
          {activeTab === 'bookings' && (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td className="text-muted small">{b.id}</td>
                      <td>{b.customerId}</td>
                      <td>{b.service?.name}</td>
                      <td>{new Date(b.dateCreated).toLocaleDateString()}</td>
                      <td className="text-muted small">{b.location || 'N/A'}</td>
                      <td>
                        <span className={`badge ${b.status === 'Pending' ? 'bg-warning text-dark' : b.status === 'Completed' ? 'bg-success' : 'bg-primary'}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {activeTab === 'users' && (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="fw-medium">{u.name}</td>
                      <td className="text-muted">{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'bg-danger' : u.role === 'provider' ? 'bg-info' : 'bg-secondary'}`}>
                          {u.role.toUpperCase()}
                        </span>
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

export default AdminDashboard;
