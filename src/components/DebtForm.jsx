import React, { useState } from 'react';

const DebtForm = ({ onAddDebt, currency }) => {
    const [formData, setFormData] = useState({
        lender: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.lender || !formData.amount) {
            alert('Please fill in lender and amount');
            return;
        }
        onAddDebt({ ...formData, id: Date.now().toString() });
        setFormData({
            lender: '',
            amount: '',
            date: new Date().toISOString().split('T')[0],
            description: ''
        });
    };

    return (
        <div className="glass-strong card mb-4 fade-in">
            <h2 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                💸 Add New Debt
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-2">
                    <div className="input-group">
                        <label className="input-label">Lender Name</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Who did you borrow from?"
                            value={formData.lender}
                            onChange={(e) => setFormData({ ...formData, lender: e.target.value })}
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
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    ➕ Add Debt
                </button>
            </form>
        </div>
    );
};

export default DebtForm;
