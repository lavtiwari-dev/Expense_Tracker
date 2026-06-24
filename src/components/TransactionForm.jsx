import React, { useState } from 'react';

const TransactionForm = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    
    onAdd({
      description,
      amount: parseFloat(amount),
      type
    });
    
    setDescription('');
    setAmount('');
  };

  return (
    <div className="glass-panel">
      <div style={{position: 'relative', zIndex: 1}}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>New Entry</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Description</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Salary, Rent, Groceries"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Amount</label>
            <input 
              type="number" 
              className="input-field" 
              placeholder="0.00"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Type</label>
            <select 
              className="input-field"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary">
            Record Entry
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
