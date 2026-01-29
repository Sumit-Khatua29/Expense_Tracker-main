import React from 'react';

const Header = () => {
  return (
    <header className="mb-4">
      <div className="text-center">
        <h1 className="gradient-text" style={{ 
          fontSize: '3rem', 
          fontWeight: '800',
          marginBottom: '0.5rem',
          letterSpacing: '-0.02em'
        }}>
          💰 Expense Tracker
        </h1>
        <p style={{ 
          color: 'var(--text-secondary)', 
          fontSize: '1.1rem',
          fontWeight: '400'
        }}>
          Track your expenses with style
        </p>
      </div>
    </header>
  );
};

export default Header;
