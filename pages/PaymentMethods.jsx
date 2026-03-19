import React from 'react';

const PaymentMethods = () => {
  const paymentMethods = [
    { id: 1, type: 'Visa', last4: '4242', expiry: '12/25', default: true },
    { id: 2, type: 'Mastercard', last4: '8888', expiry: '06/24', default: false },
  ];

  return (
    <div className="page-content">
      <h2>Payment Methods</h2>
      <button style={{
        padding: '10px 20px',
        background: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '20px'
      }}>
        + Add Payment Method
      </button>

      {paymentMethods.map(method => (
        <div key={method.id} style={{
          border: '1px solid #f0f2f5',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '15px',
          position: 'relative'
        }}>
          {method.default && (
            <span style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#007bff',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px'
            }}>
              Default
            </span>
          )}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: '24px', marginRight: '15px' }}>
              {method.type === 'Visa' ? '💳' : '💳'}
            </span>
            <div>
              <p><strong>{method.type}</strong> ending in {method.last4}</p>
              <p>Expires {method.expiry}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PaymentMethods;