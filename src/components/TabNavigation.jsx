import React from 'react';

const TabNavigation = ({ activeTab, setActiveTab }) => {
    return (
        <div className="flex-center mb-4">
            <div className="glass" style={{
                display: 'inline-flex',
                padding: '0.4rem',
                borderRadius: '30px',
                gap: '0.5rem'
            }}>
                <button
                    onClick={() => setActiveTab('expenses')}
                    className={`btn ${activeTab === 'expenses' ? 'btn-primary' : ''}`}
                    style={{
                        borderRadius: '25px',
                        background: activeTab === 'expenses' ? 'var(--gradient-primary)' : 'transparent',
                        color: activeTab === 'expenses' ? 'white' : 'var(--text-secondary)',
                        boxShadow: activeTab === 'expenses' ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none',
                        padding: '0.5rem 1.5rem'
                    }}
                >
                    Expenses
                </button>
                <button
                    onClick={() => setActiveTab('debts')}
                    className={`btn ${activeTab === 'debts' ? 'btn-danger' : ''}`}
                    style={{
                        borderRadius: '25px',
                        background: activeTab === 'debts' ? 'linear-gradient(135deg, #ff6b6b 0%, #f06595 100%)' : 'transparent',
                        color: activeTab === 'debts' ? 'white' : 'var(--text-secondary)',
                        boxShadow: activeTab === 'debts' ? '0 4px 15px rgba(255, 107, 107, 0.4)' : 'none',
                        padding: '0.5rem 1.5rem'
                    }}
                >
                    Borrowed
                </button>
                <button
                    onClick={() => setActiveTab('lent')}
                    className={`btn ${activeTab === 'lent' ? 'btn-success' : ''}`}
                    style={{
                        borderRadius: '25px',
                        background: activeTab === 'lent' ? 'linear-gradient(135deg, #4ecdc4 0%, #556270 100%)' : 'transparent',
                        color: activeTab === 'lent' ? 'white' : 'var(--text-secondary)',
                        boxShadow: activeTab === 'lent' ? '0 4px 15px rgba(78, 205, 196, 0.4)' : 'none',
                        padding: '0.5rem 1.5rem'
                    }}
                >
                    Lent
                </button>
            </div>
        </div>
    );
};

export default TabNavigation;
