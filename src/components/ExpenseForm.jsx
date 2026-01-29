import React, { useState, useEffect } from 'react';

const ExpenseForm = ({ onAddExpense, editingExpense, onUpdateExpense, onCancelEdit, currency }) => {
    const [formData, setFormData] = useState({
        amount: '',
        description: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        if (editingExpense) {
            setFormData(editingExpense);
        }
    }, [editingExpense]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.amount || !formData.description) {
            alert('Please fill in all fields');
            return;
        }

        if (parseFloat(formData.amount) <= 0) {
            alert('Amount must be greater than 0');
            return;
        }

        if (editingExpense) {
            onUpdateExpense({ ...formData, id: editingExpense.id });
        } else {
            onAddExpense({
                ...formData,
                id: Date.now().toString()
            });
        }

        setFormData({
            amount: '',
            description: '',
            category: 'Food',
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleCancel = () => {
        setFormData({
            amount: '',
            description: '',
            category: 'Food',
            date: new Date().toISOString().split('T')[0]
        });
        onCancelEdit();
    };

    return (
        <div className="glass-strong card mb-4 fade-in">
            <h2 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                {editingExpense ? '✏️ Edit Expense' : '➕ Add New Expense'}
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-2">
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

                    <div className="input-group">
                        <label className="input-label">Category</label>
                        <select
                            className="input-field"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="Food">🍔 Food</option>
                            <option value="Transport">🚗 Transport</option>
                            <option value="Entertainment">🎮 Entertainment</option>
                            <option value="Shopping">🛍️ Shopping</option>
                            <option value="Bills">📄 Bills</option>
                            <option value="Other">📦 Other</option>
                        </select>
                    </div>
                </div>

                <div className="input-group">
                    <label className="input-label">Description</label>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="What did you spend on?"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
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

                <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                        {editingExpense ? '💾 Update Expense' : '➕ Add Expense'}
                    </button>
                    {editingExpense && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="btn btn-secondary"
                        >
                            ❌ Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ExpenseForm;
