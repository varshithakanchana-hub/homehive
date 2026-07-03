import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer'
  });
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = register(formData);
    if (result.success) {
      navigate(`/${formData.role}/dashboard`);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
      <div className="card shadow-sm border-0 rounded-4" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold text-primary mb-1">Create an Account</h3>
            <p className="text-muted small">Join Home Hive today.</p>
          </div>
          
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium small">Full Name</label>
              <input 
                type="text" 
                className="form-control rounded-pill px-3" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-medium small">Email address</label>
              <input 
                type="email" 
                className="form-control rounded-pill px-3" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-medium small">Password</label>
              <input 
                type="password" 
                className="form-control rounded-pill px-3" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-medium small">I am a...</label>
              <select 
                className="form-select rounded-pill px-3 text-muted"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="customer">Customer (Looking for services)</option>
                <option value="provider">Service Provider (Offering services)</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold mb-3">Sign Up</button>
          </form>
          
          <div className="text-center small">
            <span className="text-muted">Already have an account? </span>
            <Link to="/login" className="fw-bold text-primary text-decoration-none">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
