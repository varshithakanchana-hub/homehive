// src/services/db.js

// Mock data initialization
const INITIAL_SERVICES = [
  // Maintenance (6)
  { id: 's1', name: 'Electrician', category: 'Maintenance', price: 149, icon: 'Zap', description: 'Expert electrical repairs and installations.' },
  { id: 's2', name: 'Plumbing', category: 'Maintenance', price: 149, icon: 'Droplet', description: 'Fix leaks, unclog drains, and pipe installations.' },
  { id: 's3', name: 'Carpentry', category: 'Maintenance', price: 199, icon: 'Hammer', description: 'Furniture repair, door fitting, and woodwork.' },
  { id: 's4', name: 'Painting', category: 'Maintenance', price: 499, icon: 'Paintbrush', description: 'Interior and exterior home painting.' },
  { id: 's5', name: 'Gardening', category: 'Maintenance', price: 199, icon: 'Flower2', description: 'Lawn mowing, pruning, and plant care.' },
  { id: 's6', name: 'Water Tank Cleaning', category: 'Maintenance', price: 399, icon: 'Waves', description: 'Deep cleaning for underground and overhead tanks.' },

  // Appliance Repair (8)
  { id: 's7', name: 'AC Servicing', category: 'Appliance', price: 349, icon: 'Wind', description: 'AC servicing, gas filling, and repair.' },
  { id: 's8', name: 'Washing Machine Repair', category: 'Appliance', price: 299, icon: 'Settings', description: 'Fix all washing machine issues.' },
  { id: 's9', name: 'Refrigerator Repair', category: 'Appliance', price: 299, icon: 'ThermometerSnowflake', description: 'Cooling issues and compressor repair.' },
  { id: 's10', name: 'Microwave Repair', category: 'Appliance', price: 199, icon: 'Zap', description: 'Heating problems and part replacement.' },
  { id: 's11', name: 'Water Purifier (RO) Repair', category: 'Appliance', price: 249, icon: 'Droplets', description: 'Filter change and RO repair.' },
  { id: 's12', name: 'Geyser Repair', category: 'Appliance', price: 199, icon: 'Flame', description: 'Water heater repair and installation.' },
  { id: 's13', name: 'TV Installation & Repair', category: 'Appliance', price: 299, icon: 'Tv', description: 'Wall mounting and display repairs.' },
  { id: 's14', name: 'Chimney Cleaning', category: 'Appliance', price: 399, icon: 'Wind', description: 'Kitchen chimney deep cleaning.' },

  // Cleaning & Pest Control (6)
  { id: 's15', name: 'House Deep Cleaning', category: 'Cleaning', price: 799, icon: 'Sparkles', description: 'Deep cleaning for your entire home.' },
  { id: 's16', name: 'Pest Control', category: 'Cleaning', price: 499, icon: 'Bug', description: 'Effective pest removal and prevention.' },
  { id: 's17', name: 'Sofa Cleaning', category: 'Cleaning', price: 299, icon: 'Armchair', description: 'Shampooing and stain removal.' },
  { id: 's18', name: 'Bathroom Cleaning', category: 'Cleaning', price: 199, icon: 'Bath', description: 'Stain removal and sanitization.' },
  { id: 's19', name: 'Kitchen Cleaning', category: 'Cleaning', price: 249, icon: 'Utensils', description: 'Deep cleaning and degreasing.' },
  { id: 's20', name: 'Car Wash', category: 'Cleaning', price: 199, icon: 'Car', description: 'Exterior washing and interior vacuuming.' },

  // Salon & Massage (5)
  { id: 's21', name: "Men's Salon", category: 'Personal Care', price: 149, icon: 'Scissors', description: 'Haircut, beard grooming, and facial.' },
  { id: 's22', name: "Women's Salon", category: 'Personal Care', price: 199, icon: 'Scissors', description: 'Haircut, waxing, threading, and facial.' },
  { id: 's23', name: 'Massage for Men', category: 'Personal Care', price: 499, icon: 'Activity', description: 'Relaxing home massage therapies.' },
  { id: 's24', name: 'Massage for Women', category: 'Personal Care', price: 499, icon: 'Activity', description: 'Relaxing home massage therapies.' },
  { id: 's25', name: 'Makeup & Styling', category: 'Personal Care', price: 999, icon: 'Star', description: 'Party and bridal makeup services.' },

  // Home Needs (5)
  { id: 's26', name: 'Laundry', category: 'Home Needs', price: 99, icon: 'Shirt', description: 'Washing, ironing, and dry cleaning.' },
  { id: 's27', name: 'Home Shifting', category: 'Home Needs', price: 1999, icon: 'Truck', description: 'Hassle-free packing and moving services.' },
  { id: 's28', name: 'Packers & Movers (Intra-city)', category: 'Home Needs', price: 1499, icon: 'Truck', description: 'Local home relocation.' },
  { id: 's29', name: 'Disinfection Service', category: 'Home Needs', price: 399, icon: 'Shield', description: 'Home sanitization and disinfection.' },
  { id: 's30', name: 'Driver on Demand', category: 'Home Needs', price: 299, icon: 'Car', description: 'Professional drivers for your vehicle.' }
];

const INITIAL_USERS = [
  { id: 'admin1', name: 'Admin User', email: 'admin@homehive.com', password: 'password', role: 'admin' },
  { id: 'provider1', name: 'John Provider', email: 'john@homehive.com', password: 'password', role: 'provider' },
  { id: 'customer1', name: 'Alice Customer', email: 'alice@homehive.com', password: 'password', role: 'customer', monthlyBudget: 10000 }
];

// Helper to get data from local storage
const getFromStorage = (key, initialValue = []) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(initialValue));
    return initialValue;
  }
  return JSON.parse(data);
};

// Helper to set data to local storage
const setToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize DB
export const initDB = () => {
  // Always override services to ensure we have the new 30 services
  setToStorage('hh_services', INITIAL_SERVICES);
  getFromStorage('hh_users', INITIAL_USERS);
  getFromStorage('hh_bookings', []);
  getFromStorage('hh_notifications', []);
};

// Users
export const loginUser = (email, password) => {
  const users = getFromStorage('hh_users');
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
};

export const registerUser = (userData) => {
  const users = getFromStorage('hh_users');
  if (users.find(u => u.email === userData.email)) {
    throw new Error('Email already exists');
  }
  const newUser = { ...userData, id: `u_${Date.now()}` };
  users.push(newUser);
  setToStorage('hh_users', users);
  const { password, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

export const getAllUsers = () => {
  return getFromStorage('hh_users').map(u => {
    const { password, ...rest } = u;
    return rest;
  });
};

export const getUserById = (userId) => {
  const users = getFromStorage('hh_users');
  const user = users.find(u => u.id === userId);
  if (user) {
    const { password, ...rest } = user;
    return rest;
  }
  return null;
};

export const updateUserBudget = (userId, budget) => {
  const users = getFromStorage('hh_users');
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index].monthlyBudget = Number(budget);
    setToStorage('hh_users', users);
    const { password, ...rest } = users[index];
    
    // Update local storage for current user if they are logged in
    const currentUser = JSON.parse(localStorage.getItem('hh_current_user'));
    if (currentUser && currentUser.id === userId) {
      localStorage.setItem('hh_current_user', JSON.stringify(rest));
    }
    
    return rest;
  }
  return null;
};

// Services
export const getServices = () => {
  return getFromStorage('hh_services');
};

export const getServiceById = (id) => {
  const services = getFromStorage('hh_services');
  return services.find(s => s.id === id);
};

// Bookings
export const getBookings = () => {
  return getFromStorage('hh_bookings');
};

export const getCustomerBookings = (customerId) => {
  return getFromStorage('hh_bookings').filter(b => b.customerId === customerId);
};

export const getProviderBookings = (providerId) => {
  return getFromStorage('hh_bookings'); 
};

export const createBooking = (bookingData) => {
  const bookings = getFromStorage('hh_bookings');
  const newBooking = {
    ...bookingData,
    id: `b_${Date.now()}`,
    status: 'Pending',
    dateCreated: new Date().toISOString()
  };
  bookings.push(newBooking);
  setToStorage('hh_bookings', bookings);
  
  // Create notification for customer
  createNotification(bookingData.customerId, `Your booking for ${getServiceById(bookingData.serviceId)?.name} at ${bookingData.location} is Confirmed! Our provider will reach your location soon.`);

  return newBooking;
};

export const updateBookingStatus = (bookingId, status) => {
  const bookings = getFromStorage('hh_bookings');
  const index = bookings.findIndex(b => b.id === bookingId);
  if (index !== -1) {
    bookings[index].status = status;
    setToStorage('hh_bookings', bookings);
    
    // Create notification for status update
    if (status === 'Completed') {
      createNotification(bookings[index].customerId, `Your service booking (${bookingId}) has been marked as Completed. Thank you for choosing Home Hive!`);
    } else if (status === 'Confirmed') {
      createNotification(bookings[index].customerId, `A provider has accepted your job (${bookingId}) and is on their way.`);
    } else if (status === 'Cancelled') {
      createNotification(bookings[index].customerId, `Your booking (${bookingId}) has been successfully Cancelled.`);
    }

    return bookings[index];
  }
  return null;
};

// Notifications
export const getNotifications = (userId) => {
  const notifs = getFromStorage('hh_notifications');
  return notifs.filter(n => n.userId === userId);
};

export const createNotification = (userId, message) => {
  const notifs = getFromStorage('hh_notifications');
  notifs.push({
    id: `n_${Date.now()}`,
    userId,
    message,
    date: new Date().toISOString(),
    read: false
  });
  setToStorage('hh_notifications', notifs);
};

export const markNotificationsAsRead = (userId) => {
  const notifs = getFromStorage('hh_notifications');
  const updated = notifs.map(n => {
    if (n.userId === userId) {
      return { ...n, read: true };
    }
    return n;
  });
  setToStorage('hh_notifications', updated);
};
