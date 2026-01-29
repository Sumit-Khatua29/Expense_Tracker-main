import React from 'react';
import LentItem from './LentItem';

const LentList = ({ lentItems, onDelete, currency, onMarkReceived }) => {
    if (lentItems.length === 0) {
        return (
            <div className="glass card text-center fade-in" style={{ padding: '3rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🤝</div>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                }}>
                    No Outstanding Loans
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    No one owes you money right now.
                </p>
            </div>
        );
    }

    const totalLent = lentItems.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    return (
        <div>
            <div className="glass-strong card mb-4 text-center">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Total Owed To You
                </div>
                <div className="gradient-text" style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    lineHeight: '1',
                    background: 'linear-gradient(135deg, #4ecdc4 0%, #556270 100%)',
                    WebkitBackgroundClip: 'text',
                }}>
                    {currency}{totalLent.toFixed(2)}
                </div>
            </div>

            <h2 className="mb-3" style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--text-primary)'
            }}>
                📈 People Who Owe You
            </h2>
            <div className="grid" style={{ gap: '1rem' }}>
                {lentItems.map((item, index) => (
                    <div
                        key={item.id}
                        style={{
                            animation: `slideInRight 0.5s ease forwards ${index * 0.1}s`,
                            opacity: 0
                        }}
                    >
                        <LentItem
                            item={item}
                            onDelete={onDelete}
                            currency={currency}
                            onMarkReceived={onMarkReceived}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LentList;
