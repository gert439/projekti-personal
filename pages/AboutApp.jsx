import React from 'react';

const AboutApp = () => {
  return (
    <div className="page-content">
      <h2>About App</h2>
      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>📱</div>
        <h1 style={{ marginBottom: '10px' }}>My App Name</h1>
        <p style={{ color: '#6c757d' }}>Version 1.0.0</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Description</h3>
        <p style={{ lineHeight: '1.6' }}>
          This is a sample application built with React. It demonstrates a complete 
          user profile interface with multiple sections including orders, wishlist, 
          address book, payment methods, and more.
        </p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Features</h3>
        <ul style={{ paddingLeft: '20px' }}>
          <li>User Profile Management</li>
          <li>Order History</li>
          <li>Wishlist</li>
          <li>Address Book</li>
          <li>Payment Methods</li>
          <li>Notifications</li>
          <li>Settings</li>
        </ul>
      </div>

      <div>
        <h3>Technologies Used</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
          <span style={{ background: '#e9ecef', padding: '5px 10px', borderRadius: '4px' }}>React</span>
          <span style={{ background: '#e9ecef', padding: '5px 10px', borderRadius: '4px' }}>React Router</span>
          <span style={{ background: '#e9ecef', padding: '5px 10px', borderRadius: '4px' }}>JavaScript</span>
          <span style={{ background: '#e9ecef', padding: '5px 10px', borderRadius: '4px' }}>CSS3</span>
        </div>
      </div>
    </div>
  );
};

export default AboutApp;