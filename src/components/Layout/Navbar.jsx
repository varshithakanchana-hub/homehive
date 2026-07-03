import React, { useContext, useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Home, Bell } from 'lucide-react';
import { getNotifications, markNotificationsAsRead } from '../../services/db';

const AppNavbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    if (user) {
      loadNotifications();
      const interval = setInterval(loadNotifications, 3000);
      return () => clearInterval(interval);
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifRef]);

  const loadNotifications = () => {
    const notifs = getNotifications(user.id);
    setNotifications(notifs.reverse());
    setUnreadCount(notifs.filter(n => !n.read).length);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleNotifs = () => {
    setShowNotifs(!showNotifs);
    if (!showNotifs && unreadCount > 0) {
      markNotificationsAsRead(user.id);
      setUnreadCount(0);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center text-primary" to="/">
          <Home className="me-2" size={24} />
          Home Hive
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/contact">Contact</Link>
            </li>
            {user ? (
              <>
                <li className="nav-item position-relative ms-lg-3" ref={notifRef}>
                  <button className="btn btn-link nav-link position-relative p-2" onClick={toggleNotifs}>
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '0.65em'}}>
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {showNotifs && (
                    <div className="position-absolute end-0 mt-2 bg-white shadow rounded-3 border" style={{width: '300px', zIndex: 1000}}>
                      <div className="p-3 border-bottom fw-bold text-dark">Notifications</div>
                      <div style={{maxHeight: '300px', overflowY: 'auto'}}>
                        {notifications.length === 0 ? (
                          <div className="p-3 text-muted small text-center">No new notifications</div>
                        ) : (
                          notifications.map(n => (
                            <div key={n.id} className={`p-3 border-bottom small ${n.read ? 'text-muted' : 'fw-medium text-dark bg-light'}`}>
                              {n.message}
                              <div className="text-secondary mt-1" style={{fontSize: '0.8em'}}>{new Date(n.date).toLocaleString()}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </li>
                <li className="nav-item ms-lg-3">
                  <Link className="nav-link fw-medium" to={`/${user.role}/dashboard`}>Dashboard</Link>
                </li>
                <li className="nav-item ms-lg-3">
                  <button onClick={handleLogout} className="btn btn-outline-danger btn-sm rounded-pill px-4 mt-2 mt-lg-0">Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-3 mb-2 mb-lg-0 mt-2 mt-lg-0">
                  <Link className="btn btn-outline-primary btn-sm rounded-pill px-4 w-100" to="/login">Login</Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-primary btn-sm rounded-pill px-4 w-100" to="/register">Sign Up</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
