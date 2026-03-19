import React from 'react';

const Orders = () => {
  const orders = [
    { id: 1, date: '2024-01-15', total: '$45.99', status: 'Delivered' },
    { id: 2, date: '2024-01-10', total: '$89.50', status: 'Processing' },
    { id: 3, date: '2024-01-05', total: '$23.99', status: 'Shipped' },
  ];

  return (
    <div className="page-content">
      <h2>My Orders</h2>
      <div className="orders-list">
        {orders.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f2f5' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Order ID</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Total</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #f0f2f5' }}>
                  <td style={{ padding: '10px' }}>#{order.id}</td>
                  <td style={{ padding: '10px' }}>{order.date}</td>
                  <td style={{ padding: '10px' }}>{order.total}</td>
                  <td style={{ padding: '10px' }}>
                    <span style={{ 
                      padding: '4px 8px', 
                      background: order.status === 'Delivered' ? '#d4edda' : '#fff3cd',
                      color: order.status === 'Delivered' ? '#155724' : '#856404',
                      borderRadius: '4px'
                    }}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No orders found</p>
        )}
      </div>
    </div>
  );
};

export default Orders;