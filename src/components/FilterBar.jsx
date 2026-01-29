import React from 'react';

const FilterBar = ({ selectedCategory, onCategoryChange }) => {
    const categories = [
        { name: 'All', icon: '📊', color: 'var(--gradient-primary)' },
        { name: 'Food', icon: '🍔', color: 'var(--cat-food)' },
        { name: 'Transport', icon: '🚗', color: 'var(--cat-transport)' },
        { name: 'Entertainment', icon: '🎮', color: 'var(--cat-entertainment)' },
        { name: 'Shopping', icon: '🛍️', color: 'var(--cat-shopping)' },
        { name: 'Bills', icon: '📄', color: 'var(--cat-bills)' },
        { name: 'Other', icon: '📦', color: 'var(--cat-other)' }
    ];

    return (
        <div className="glass card mb-4 fade-in">
            <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-secondary)'
            }}>
                🔍 Filter by Category
            </h3>
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat.name}
                        onClick={() => onCategoryChange(cat.name)}
                        className="btn btn-small"
                        style={{
                            background: selectedCategory === cat.name
                                ? cat.color
                                : 'rgba(26, 26, 36, 0.6)',
                            border: selectedCategory === cat.name
                                ? 'none'
                                : '1px solid var(--glass-border)',
                            color: 'white',
                            boxShadow: selectedCategory === cat.name
                                ? `0 4px 15px ${cat.color}40`
                                : 'none',
                            transform: selectedCategory === cat.name ? 'scale(1.05)' : 'scale(1)',
                        }}
                    >
                        {cat.icon} {cat.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FilterBar;
