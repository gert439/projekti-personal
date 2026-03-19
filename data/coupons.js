export const coupons = [
  {
    id: 1,
    code: 'WELCOME10',
    discount: 10,
    type: 'percentage',
    minPurchase: 50,
    description: '10% off on your first purchase',
    expiry: '2024-12-31'
  },
  {
    id: 2,
    code: 'SAVE20',
    discount: 20,
    type: 'percentage',
    minPurchase: 100,
    description: '20% off on orders above $100',
    expiry: '2024-12-31'
  },
  {
    id: 3,
    code: 'FLAT50',
    discount: 50,
    type: 'fixed',
    minPurchase: 200,
    description: '$50 off on orders above $200',
    expiry: '2024-12-31'
  },
  {
    id: 4,
    code: 'FREESHIP',
    discount: 0,
    type: 'freeshipping',
    minPurchase: 0,
    description: 'Free shipping on all orders',
    expiry: '2024-12-31'
  }
];