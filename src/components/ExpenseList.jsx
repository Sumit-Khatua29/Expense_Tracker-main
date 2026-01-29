import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onEdit, onDelete, currency }) => {
    if (expenses.length === 0) {
        return (
            <div className="glass card text-center fade-in" style={{ padding: '3rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📭</div>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                }}>
                    No expenses yet
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    Start tracking your expenses by adding one above!
                </p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="mb-3" style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--text-primary)'
            }}>
                📝 Your Expenses
            </h2>
            <div className="grid" style={{ gap: '1rem' }}>
                {expenses.map((expense, index) => (
                    <div
                        key={expense.id}
                        style={{
                            animation: `slideInRight 0.5s ease forwards ${index * 0.1}s`,
                            opacity: 0
                        }}
                    >
                        <ExpenseItem
                            expense={expense}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            currency={currency}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExpenseList;
