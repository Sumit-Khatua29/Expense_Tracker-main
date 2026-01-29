import React from 'react';

const ExpenseItem = ({ expense, onEdit, onDelete, currency }) => {
    const categoryColors = {
        'Food': 'var(--cat-food)',
        'Transport': 'var(--cat-transport)',
        'Entertainment': 'var(--cat-entertainment)',
        'Shopping': 'var(--cat-shopping)',
        'Bills': 'var(--cat-bills)',
        'Other': 'var(--cat-other)'
    };

    const categoryIcons = {
        'Food': '🍔',
        'Transport': '🚗',
        'Entertainment': '🎮',
        'Shopping': '🛍️',
        'Bills': '📄',
        'Other': '📦'
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div
            className="card slide-in"
            style={{
                borderLeft: `4px solid ${categoryColors[expense.category]}`,
                position: 'relative',
                overflow: 'visible'
            }}
        >
            <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                <div style={{ flex: 1 }}>
                    <div className="flex" style={{ alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>
                            {categoryIcons[expense.category]}
                        </span>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            margin: 0
                        }}>
                            {expense.description}
                        </h3>
                    </div>
                    <div style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <span style={{
                            background: categoryColors[expense.category] + '20',
                            color: categoryColors[expense.category],
                            padding: '0.25rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: '500'
                        }}>
                            {expense.category}
                        </span>
                        <span>📅 {formatDate(expense.date)}</span>
                    </div>
                </div>

                <div className="gradient-text" style={{
                    fontSize: '1.75rem',
                    fontWeight: '800',
                    marginLeft: '1rem'
                }}>
                    {currency}{parseFloat(expense.amount).toFixed(2)}
                </div>
            </div>

            <div className="flex gap-2" style={{ marginTop: '1rem' }}>
                <button
                    onClick={() => onEdit(expense)}
                    className="btn btn-secondary btn-small"
                    style={{ flex: 1 }}
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={() => onDelete(expense.id)}
                    className="btn btn-danger btn-small"
                    style={{ flex: 1 }}
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
};

export default ExpenseItem;
