import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getCustomerBookings, getServiceById, updateUserBudget } from '../services/db';
import { Link } from 'react-router-dom';
import { Wallet, PiggyBank, PieChart, Activity, Edit2 } from 'lucide-react';

const CustomerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [budget, setBudget] = useState(0);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [newBudget, setNewBudget] = useState('');

  // Financial Stats
  const [monthlySpending, setMonthlySpending] = useState(0);
  const [savings, setSavings] = useState(0);
  const [categorySpending, setCategorySpending] = useState({});

  useEffect(() => {
    if (user) {
      setBudget(user.monthlyBudget || 0);
      setNewBudget(user.monthlyBudget || 0);
      
      const myBookings = getCustomerBookings(user.id);
      const enriched = myBookings.map(b => ({
        ...b,
        service: getServiceById(b.serviceId)
      }));
      setBookings(enriched.reverse());
      
      calculateFinancials(enriched);
    }
  }, [user]);

  const calculateFinancials = (allBookings) => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    let totalSpent = 0;
    let totalSaved = 0;
    const categories = {};

    allBookings.forEach(b => {
      const bDate = new Date(b.dateCreated);
      // Only count completed bookings for the current month
      if (b.status === 'Completed' && bDate.getMonth() === currentMonth && bDate.getFullYear() === currentYear) {
        const price = b.service?.price || 0;
        totalSpent += price;
        
        // Assuming market rate is 30% higher, savings is 30% of market rate. 
        // If our price is 70% of market rate: MarketRate = price / 0.7. Savings = MarketRate - price
        const marketRate = price / 0.7;
        totalSaved += (marketRate - price);

        const cat = b.service?.category || 'Other';
        if (!categories[cat]) categories[cat] = 0;
        categories[cat] += price;
      }
    });

    setMonthlySpending(totalSpent);
    setSavings(Math.round(totalSaved));
    setCategorySpending(categories);
  };

  const handleUpdateBudget = () => {
    if (newBudget > 0) {
      updateUserBudget(user.id, newBudget);
      setBudget(Number(newBudget));
      setIsEditingBudget(false);
    }
  };

  if (!user) return null;

  const budgetPercentage = budget > 0 ? Math.min((monthlySpending / budget) * 100, 100) : 0;
  const progressColor = budgetPercentage > 90 ? 'bg-danger' : budgetPercentage > 75 ? 'bg-warning' : 'bg-success';

  return (
    <div className="container py-5 flex-grow-1">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Financial Dashboard</h2>
          <p className="text-muted mb-0">Welcome back, {user.name}. Here's your monthly overview.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/my-bookings" className="btn btn-outline-primary rounded-pill px-4">My Bookings</Link>
          <Link to="/services" className="btn btn-primary rounded-pill px-4">Book Service</Link>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* Budget Tracker */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3 text-primary">
                    <Wallet size={24} />
                  </div>
                  <h5 className="fw-bold mb-0">Monthly Budget Tracker</h5>
                </div>
                {!isEditingBudget ? (
                  <button className="btn btn-link p-0 text-muted" onClick={() => setIsEditingBudget(true)}>
                    <Edit2 size={16} />
                  </button>
                ) : null}
              </div>

              {isEditingBudget ? (
                <div className="d-flex gap-2 mb-4">
                  <input 
                    type="number" 
                    className="form-control form-control-sm rounded-pill px-3" 
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                  />
                  <button className="btn btn-sm btn-primary rounded-pill px-3" onClick={handleUpdateBudget}>Save</button>
                  <button className="btn btn-sm btn-light rounded-pill px-3" onClick={() => setIsEditingBudget(false)}>Cancel</button>
                </div>
              ) : (
                <h3 className="fw-bold mb-1">₹{budget.toLocaleString()}</h3>
              )}
              
              <div className="d-flex justify-content-between text-muted small mb-2 mt-3">
                <span>Spent: ₹{monthlySpending.toLocaleString()}</span>
                <span>Remaining: ₹{Math.max(budget - monthlySpending, 0).toLocaleString()}</span>
              </div>
              <div className="progress" style={{ height: '10px' }}>
                <div className={`progress-bar ${progressColor} progress-bar-striped progress-bar-animated`} style={{ width: `${budgetPercentage}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Savings & Spending */}
        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100 bg-success text-white">
            <div className="card-body p-4 d-flex flex-column justify-content-center">
              <div className="d-flex align-items-center mb-3 opacity-75">
                <PiggyBank size={20} className="me-2" />
                <h6 className="mb-0 fw-bold">Your Savings</h6>
              </div>
              <h2 className="fw-bold mb-2">₹{savings.toLocaleString()}</h2>
              <p className="small opacity-75 mb-0">Saved vs. standard market rates this month.</p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100 bg-primary text-white">
            <div className="card-body p-4 d-flex flex-column justify-content-center">
              <div className="d-flex align-items-center mb-3 opacity-75">
                <Activity size={20} className="me-2" />
                <h6 className="mb-0 fw-bold">Monthly Spend</h6>
              </div>
              <h2 className="fw-bold mb-2">₹{monthlySpending.toLocaleString()}</h2>
              <p className="small opacity-75 mb-0">Total spent on completed services.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Spending By Category */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-4">
                <div className="bg-light p-2 rounded-3 me-3 text-secondary">
                  <PieChart size={24} />
                </div>
                <h5 className="fw-bold mb-0">Spending by Category</h5>
              </div>
              
              {Object.keys(categorySpending).length === 0 ? (
                <div className="text-center py-4 text-muted small">No spending data this month.</div>
              ) : (
                Object.entries(categorySpending).map(([category, amount]) => {
                  const percent = Math.round((amount / monthlySpending) * 100);
                  return (
                    <div key={category} className="mb-3">
                      <div className="d-flex justify-content-between small fw-medium mb-1">
                        <span>{category}</span>
                        <span>₹{amount.toLocaleString()} ({percent}%)</span>
                      </div>
                      <div className="progress" style={{ height: '6px' }}>
                        <div className="progress-bar bg-info" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">Recent Activity</h5>
                <Link to="/my-bookings" className="small text-decoration-none">View All</Link>
              </div>
              
              {bookings.length === 0 ? (
                <div className="text-center py-4 text-muted small">No recent activity.</div>
              ) : (
                <div className="list-group list-group-flush">
                  {bookings.slice(0, 5).map(b => (
                    <div key={b.id} className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center border-bottom-0 mb-2 bg-light rounded-3 px-3">
                      <div>
                        <h6 className="fw-bold mb-1">{b.service?.name}</h6>
                        <small className="text-muted d-block">{new Date(b.dateCreated).toLocaleDateString()} • {b.location || 'N/A'}</small>
                      </div>
                      <div className="text-end">
                        <div className="fw-bold text-primary mb-1">₹{b.service?.price}</div>
                        <span className={`badge ${
                          b.status === 'Pending' ? 'bg-warning text-dark' : 
                          b.status === 'Completed' ? 'bg-success' : 
                          b.status === 'Cancelled' ? 'bg-danger' : 'bg-primary'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
