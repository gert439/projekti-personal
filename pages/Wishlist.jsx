import React from 'react';

const Wishlist = () => {
  const wishlistItems = [
    { id: 1, name: 'Product 1', price: '$29.99', inStock: true },
    { id: 2, name: 'Product 2', price: '$49.99', inStock: false },
    { id: 3, name: 'Product 3', price: '$19.99', inStock: true },
  ];

  return (
    <div className="page-content">
      <h2>My Wishlist</h2>
      <div className="wishlist-items">
        {wishlistItems.map(item => (
          <div key={item.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px',
            border: '1px solid #f0f2f5',
            borderRadius: '8px',
            marginBottom: '10px'
          }}>
            <div>
              <h3 style={{ marginBottom: '5px' }}>{item.name}</h3>
              <p style={{ color: '#28a745', fontWeight: 'bold' }}>{item.price}</p>
              <p style={{ color: item.inStock ? '#28a745' : '#dc3545' }}>
                {item.inStock ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>
            <button style={{
              padding: '8px 16px',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;