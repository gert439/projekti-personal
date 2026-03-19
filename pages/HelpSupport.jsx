import React from 'react';

const HelpSupport = () => {
  const faqs = [
    { q: 'How do I track my order?', a: 'You can track your order in the My Orders section.' },
    { q: 'What is your return policy?', a: 'We accept returns within 30 days of purchase.' },
    { q: 'How do I change my password?', a: 'Go to Settings to change your password.' },
  ];

  return (
    <div className="page-content">
      <h2>Help & Support</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <h3>Frequently Asked Questions</h3>
        {faqs.map((faq, index) => (
          <div key={index} style={{
            border: '1px solid #f0f2f5',
            borderRadius: '8px',
            padding: '15px',
            marginTop: '10px'
          }}>
            <p><strong>Q: {faq.q}</strong></p>
            <p>A: {faq.a}</p>
          </div>
        ))}
      </div>

      <div>
        <h3>Contact Us</h3>
        <p>Email: support@example.com</p>
        <p>Phone: +1 (555) 123-4567</p>
        <p>Live Chat: Available 24/7</p>
      </div>
    </div>
  );
};

export default HelpSupport;