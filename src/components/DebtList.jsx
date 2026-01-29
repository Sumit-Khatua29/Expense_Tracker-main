import React from 'react';
import DebtItem from './DebtItem';

const DebtList = ({ debts, onDelete, currency, onMarkPaid }) => {
    if (debts.length === 0) {
        return (
            <div className="glass card text-center fade-in" style={{ padding: '3rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                }}>
                    Debt Free!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    You don't owe anyone anything. Great job!
                </p>
            </div>
        );
    }

    const totalDebt = debts.reduce((sum, debt) => sum + parseFloat(debt.amount), 0);

    return (
        <div>
            <div className="glass-strong card mb-4 text-center">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Total Outstanding Debt
                </div>
                <div className="gradient-text" style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    lineHeight: '1',
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #f06595 100%)',
                    WebkitBackgroundClip: 'text',
                }}>
                    {currency}{totalDebt.toFixed(2)}
                </div>
            </div>

            <h2 className="mb-3" style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--text-primary)'
            }}>
                📉 Your Debts
            </h2>
            <div className="grid" style={{ gap: '1rem' }}>
                {debts.map((debt, index) => (
                    <div
                        key={debt.id}
                        style={{
                            animation: `slideInRight 0.5s ease forwards ${index * 0.1}s`,
                            opacity: 0
                        }}
                    >
                        <DebtItem
                            debt={debt}
                            onDelete={onDelete}
                            currency={currency}
                            onMarkPaid={onMarkPaid}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DebtList;
