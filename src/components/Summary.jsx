import React from 'react';

const Summary = ({ expenses, currency }) => {
    const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

    const categoryTotals = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + parseFloat(expense.amount);
        return acc;
    }, {});

    const categories = [
        { name: 'Food', color: 'var(--cat-food)', icon: '🍔' },
        { name: 'Transport', color: 'var(--cat-transport)', icon: '🚗' },
        { name: 'Entertainment', color: 'var(--cat-entertainment)', icon: '🎮' },
        { name: 'Shopping', color: 'var(--cat-shopping)', icon: '🛍️' },
        { name: 'Bills', color: 'var(--cat-bills)', icon: '📄' },
        { name: 'Other', color: 'var(--cat-other)', icon: '📦' }
    ];

    const maxCategoryAmount = Math.max(...Object.values(categoryTotals), 1);

    return (
        <div className="glass-strong card mb-4 fade-in">
            <h2 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                📊 Summary
            </h2>

            <div className="mb-4 text-center">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Total Expenses
                </div>
                <div className="gradient-text" style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    lineHeight: '1'
                }}>
                    {currency}{total.toFixed(2)}
                </div>
            </div>

            {expenses.length > 0 && (
                <div>
                    <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        marginBottom: '1rem',
                        color: 'var(--text-secondary)'
                    }}>
                        By Category
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {categories.map(cat => {
                            const amount = categoryTotals[cat.name] || 0;
                            const percentage = total > 0 ? (amount / total) * 100 : 0;
                            const barWidth = maxCategoryAmount > 0 ? (amount / maxCategoryAmount) * 100 : 0;

                            if (amount === 0) return null;

                            return (
                                <div key={cat.name}>
                                    <div className="flex-between mb-1">
                                        <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                                            {cat.icon} {cat.name}
                                        </span>
                                        <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                                            {currency}{amount.toFixed(2)} ({percentage.toFixed(0)}%)
                                        </span>
                                    </div>
                                    <div style={{
                                        width: '100%',
                                        height: '8px',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        borderRadius: '4px',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            width: `${barWidth}%`,
                                            height: '100%',
                                            background: cat.color,
                                            borderRadius: '4px',
                                            transition: 'width 0.5s ease',
                                            boxShadow: `0 0 10px ${cat.color}50`
                                        }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Summary;
