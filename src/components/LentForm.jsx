import React, { useState } from 'react';

const LentForm = ({ onAddLent, currency }) => {
    const [formData, setFormData] = useState({
        borrower: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.borrower || !formData.amount) {
            alert('Please fill in borrower and amount');
            return;
        }
        onAddLent({ ...formData, id: Date.now().toString() });
        setFormData({
            borrower: '',
            amount: '',
            date: new Date().toISOString().split('T')[0],
            description: ''
        });
    };

    return (
        <div className="glass-strong card mb-4 fade-in">
            <h2 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                💸 Record Lent Money
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-2">
                    <div className="input-group">
                        <label className="input-label">Borrower Name</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Who did you lend to?"
                            value={formData.borrower}
                            onChange={(e) => setFormData({ ...formData, borrower: e.target.value })}
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Amount ({currency})</label>
                        <input
                            type="number"
                            step="0.01"
                            className="input-field"
                            placeholder="0.00"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        />
                    </div>
                </div>
                <div className="input-group">
                    <label className="input-label">Date</label>
                    <input
                        type="date"
                        className="input-field"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                </div>
                <div className="input-group">
                    <label className="input-label">Notes (Optional)</label>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Any details?"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, #4ecdc4 0%, #556270 100%)', boxShadow: '0 4px 15px rgba(78, 205, 196, 0.4)' }}>
                    ➕ Add Lent Record
                </button>
            </form>
        </div>
    );
};

export default LentForm;
