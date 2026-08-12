// src/components/keystatic/CustomNavbarBrand.tsx
import React from 'react';

export function CustomNavbarBrand() {
  const handleAlertClick = () => {
    alert('Dashboard Navbar Button Clicked!');
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', // Stacks items vertically
      alignItems: 'flex-start', // Aligns items to the left
      gap: '4px', // Space between text and button
      padding: '4px 0' 
    }}>
      {/* Text Admin Above */}
      <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>
        Car Delivery Videos Admin
      </span>
      
      {/* Button Below */}
      <button
        type="button"
        onClick={handleAlertClick}
        style={{
          padding: '4px 10px',
          fontSize: '0.75rem',
          backgroundColor: '#e11d48',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'background-color 0.2s'
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#be123c')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#e11d48')}
      >
        Trigger Alert
      </button>
    </div>
  );
}
