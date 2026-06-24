import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import Calculator from './components/Calculator';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: uuidv4(), description: 'Salary', amount: 5000, type: 'income', date: new Date().toISOString() },
      { id: uuidv4(), description: 'Rent', amount: 1500, type: 'expense', date: new Date().toISOString() },
      { id: uuidv4(), description: 'Groceries', amount: 300, type: 'expense', date: new Date().toISOString() }
    ];
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      { ...transaction, id: uuidv4(), date: new Date().toISOString() }
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  return (
    <>
      <Header balance={balance} income={income} expense={expense} />
      
      <div className="app-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <TransactionForm onAdd={addTransaction} />
          <ExpenseChart transactions={transactions} />
        </div>
        
        <TransactionList 
          transactions={transactions} 
          onDelete={deleteTransaction} 
        />
      </div>
      
      <Calculator />
    </>
  );
}

export default App;
