import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.success) {
      const userStr = localStorage.getItem('hh_current_user');
      const user = JSON.parse(userStr);
      navigate(`/${user.role}/dashboard`);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
      <div className="card shadow-sm border-0 rounded-4" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold text-primary mb-1">Welcome Back</h3>
            <p className="text-muted small">Log in to manage your home services.</p>
          </div>
          
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium small">Email address</label>
              <input 
                type="email" 
                className="form-control rounded-pill px-3" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-medium small">Password</label>
              <input 
                type="password" 
                className="form-control rounded-pill px-3" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold mb-3">Login</button>
          </form>
          
          <div className="text-center small">
            <span className="text-muted">Don't have an account? </span>
            <Link to="/register" className="fw-bold text-primary text-decoration-none">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
