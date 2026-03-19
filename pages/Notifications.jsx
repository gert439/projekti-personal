import React from 'react';

const Notifications = () => {
  const notifications = [
    { id: 1, message: 'Your order has been shipped', time: '2 hours ago', read: false },
    { id: 2, message: 'New items in your wishlist are on sale', time: '1 day ago', read: false },
    { id: 3, message: 'Payment method expired', time: '3 days ago', read: true },
  ];

  return (
    <div className="page-content">
      <h2>Notifications</h2>
      <div className="notifications-list">
        {notifications.map(notification => (
          <div key={notification.id} style={{
            padding: '15px',
            border: '1px solid #f0f2f5',
            borderRadius: '8px',
            marginBottom: '10px',
            background: notification.read ? 'white' : '#e8f4fd',
            cursor: 'pointer'
          }}>
            <p style={{ marginBottom: '5px' }}>{notification.message}</p>
            <small style={{ color: '#6c757d' }}>{notification.time}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;