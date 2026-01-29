import React from 'react';

const LentItem = ({ item, onDelete, currency, onMarkReceived }) => {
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
                borderLeft: `4px solid #4ecdc4`,
                position: 'relative',
                overflow: 'visible'
            }}
        >
            <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                <div style={{ flex: 1 }}>
                    <div className="flex" style={{ alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>
                            📤
                        </span>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            margin: 0
                        }}>
                            From: {item.borrower}
                        </h3>
                    </div>
                    {item.description && (
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                            {item.description}
                        </div>
                    )}
                    <div style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <span>📅 Lent on {formatDate(item.date)}</span>
                    </div>
                </div>

                <div style={{
                    fontSize: '1.75rem',
                    fontWeight: '800',
                    marginLeft: '1rem',
                    color: '#4ecdc4'
                }}>
                    {currency}{parseFloat(item.amount).toFixed(2)}
                </div>
            </div>

            <div className="flex gap-2" style={{ marginTop: '1rem' }}>
                <button
                    onClick={() => onMarkReceived(item.id)}
                    className="btn btn-secondary btn-small"
                    style={{ flex: 1, borderColor: '#4ecdc4', color: '#4ecdc4' }}
                >
                    ✅ Mark Received
                </button>
                <button
                    onClick={() => onDelete(item.id)}
                    className="btn btn-danger btn-small"
                    style={{ flex: 1 }}
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
};

export default LentItem;
