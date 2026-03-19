import React from 'react';

const AddressBook = () => {
  const addresses = [
    { id: 1, name: 'Home', street: '123 Main St', city: 'New York', zip: '10001', default: true },
    { id: 2, name: 'Work', street: '456 Office Ave', city: 'New York', zip: '10002', default: false },
  ];

  return (
    <div className="page-content">
      <h2>Address Book</h2>
      <button style={{
        padding: '10px 20px',
        background: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '20px'
      }}>
        + Add New Address
      </button>
      
      <div className="addresses-grid">
        {addresses.map(address => (
          <div key={address.id} style={{
            border: '1px solid #f0f2f5',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '15px',
            position: 'relative'
          }}>
            {address.default && (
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
            <h3 style={{ marginBottom: '10px' }}>{address.name}</h3>
            <p>{address.street}</p>
            <p>{address.city}, {address.zip}</p>
            <div style={{ marginTop: '15px' }}>
              <button style={{ marginRight: '10px', padding: '5px 10px' }}>Edit</button>
              <button style={{ padding: '5px 10px' }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddressBook;