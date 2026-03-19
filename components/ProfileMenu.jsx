import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import './ProfileMenu.css';

const ProfileMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);

  const menuItems = [
    { id: 'orders', label: 'My Orders', icon: '📦', path: '/profile/orders' },
    { id: 'wishlist', label: 'Wishlist', icon: '❤️', path: '/profile/wishlist' },
    { id: 'address', label: 'Address Book', icon: '📍', path: '/profile/address' },
    { id: 'payments', label: 'Payment Methods', icon: '💳', path: '/profile/payments' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', path: '/profile/notifications' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/profile/settings' },
    { id: 'help', label: 'Help & Support', icon: '❓', path: '/profile/help' },
    { id: 'about', label: 'About App', icon: 'ℹ️', path: '/profile/about' }
  ];

  const handleMenuClick = (path) => {
    setActiveItem(path);
    navigate(path);
  };

  return (
    <div className="profile-container">
      <div className="profile-sidebar">
        <h2>My Account</h2>
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li 
              key={item.id} 
              className={activeItem === item.path ? 'active' : ''}
              onClick={() => handleMenuClick(item.path)}
            >
              <Link to={item.path} className="menu-link">
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="profile-content">
        <Outlet />
      </div>
    </div>
  );
};

export default ProfileMenu;