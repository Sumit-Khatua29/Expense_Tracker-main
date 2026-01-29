import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import FilterBar from './components/FilterBar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ThemeToggle from './components/ThemeToggle';
import CurrencySelector from './components/CurrencySelector';
import TabNavigation from './components/TabNavigation';
import DebtForm from './components/DebtForm';
import DebtList from './components/DebtList';
import LentForm from './components/LentForm';
import LentList from './components/LentList';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('expenses');
  const [expenses, setExpenses] = useState([]);
  const [debts, setDebts] = useState([]);
  const [lent, setLent] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingExpense, setEditingExpense] = useState(null);

  // Theme state
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  // Currency state
  const [currency, setCurrency] = useState(() => {
    const savedCurrency = localStorage.getItem('currency');
    return savedCurrency || '$';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist currency
  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  // Load data from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
    const savedDebts = localStorage.getItem('debts');
    if (savedDebts) {
      setDebts(JSON.parse(savedDebts));
    }
    const savedLent = localStorage.getItem('lent');
    if (savedLent) {
      setLent(JSON.parse(savedLent));
    }
  }, []);

  // Save data to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('debts', JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem('lent', JSON.stringify(lent));
  }, [lent]);

  // Expense Handlers
  const handleAddExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const handleUpdateExpense = (updatedExpense) => {
    setExpenses(expenses.map(exp =>
      exp.id === updatedExpense.id ? updatedExpense : exp
    ));
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(expenses.filter(exp => exp.id !== id));
    }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // Debt Handlers
  const handleAddDebt = (debt) => {
    setDebts([debt, ...debts]);
  };

  const handleDeleteDebt = (id) => {
    if (window.confirm('Are you sure you want to delete this debt record?')) {
      setDebts(debts.filter(d => d.id !== id));
    }
  };

  const handleMarkDebtPaid = (id) => {
    if (window.confirm('Mark this debt as fully paid? This will remove it from the list.')) {
      setDebts(debts.filter(d => d.id !== id));
    }
  };

  // Lent Handlers
  const handleAddLent = (lentItem) => {
    setLent([lentItem, ...lent]);
  };

  const handleDeleteLent = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setLent(lent.filter(l => l.id !== id));
    }
  };

  const handleMarkLentReceived = (id) => {
    if (window.confirm('Mark this loan as fully received? This will remove it from the list.')) {
      setLent(lent.filter(l => l.id !== id));
    }
  };

  // Filter expenses by category
  const filteredExpenses = selectedCategory === 'All'
    ? expenses
    : expenses.filter(exp => exp.category === selectedCategory);

  // Sort expenses by date (newest first)
  const sortedExpenses = [...filteredExpenses].sort((a, b) =>
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', position: 'relative' }}>
      <CurrencySelector currency={currency} setCurrency={setCurrency} />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <Header />

      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === 'expenses' && (
        <div className="grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          <div>
            <ExpenseForm
              onAddExpense={handleAddExpense}
              editingExpense={editingExpense}
              onUpdateExpense={handleUpdateExpense}
              onCancelEdit={handleCancelEdit}
              currency={currency}
            />

            <Summary expenses={expenses} currency={currency} />
          </div>

          <div>
            <FilterBar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <ExpenseList
              expenses={sortedExpenses}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
              currency={currency}
            />
          </div>
        </div>
      )}

      {activeTab === 'debts' && (
        <div className="grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          <div>
            <DebtForm onAddDebt={handleAddDebt} currency={currency} />
          </div>
          <div>
            <DebtList
              debts={debts}
              onDelete={handleDeleteDebt}
              currency={currency}
              onMarkPaid={handleMarkDebtPaid}
            />
          </div>
        </div>
      )}

      {activeTab === 'lent' && (
        <div className="grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          <div>
            <LentForm onAddLent={handleAddLent} currency={currency} />
          </div>
          <div>
            <LentList
              lentItems={lent}
              onDelete={handleDeleteLent}
              currency={currency}
              onMarkReceived={handleMarkLentReceived}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
