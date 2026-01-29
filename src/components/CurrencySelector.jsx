import React from 'react';

const CurrencySelector = ({ currency, setCurrency }) => {
    const currencies = [
        { symbol: '$', name: 'USD' },
        { symbol: '₹', name: 'INR' },
        { symbol: '€', name: 'EUR' },
        { symbol: '£', name: 'GBP' },
        { symbol: '¥', name: 'JPY' },
        { symbol: 'CA$', name: 'CAD' },
        { symbol: 'AU$', name: 'AUD' },
    ];

    return (
        <select
            className="btn btn-secondary glass"
            style={{
                position: 'absolute',
                top: '1rem',
                right: '4rem', // Positioned to the left of the ThemeToggle
                zIndex: 10,
                padding: '0.4rem 0.8rem',
                borderRadius: '20px',
                appearance: 'none',
                cursor: 'pointer',
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '1rem',
                height: '40px'
            }}
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Select Currency"
        >
            {currencies.map((curr) => (
                <option key={curr.name} value={curr.symbol}>
                    {curr.symbol} {curr.name}
                </option>
            ))}
        </select>
    );
};

export default CurrencySelector;
