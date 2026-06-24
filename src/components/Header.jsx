import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

const Header = ({ balance, income, expense }) => {
  return (
    <div className="glass-panel" style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
        <Wallet size={32} color="var(--accent-color)" />
        <h1 className="text-gradient">Ledger Book</h1>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div style={{ background: 'var(--panel-inner-bg)', padding: '1.25rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', fontFamily: 'var(--font-body)', fontWeight: 500 }}>Total Balance</h3>
          <h2 style={{ fontSize: '2.2rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>${balance.toFixed(2)}</h2>
        </div>
        
        <div style={{ background: 'var(--income-bg)', padding: '1.25rem', border: '1px solid var(--income-border)', borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <TrendingUp size={16} color="var(--income-color)" />
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontFamily: 'var(--font-body)' }}>Income</h3>
          </div>
          <h2 style={{ color: 'var(--income-color)', fontSize: '1.8rem' }}>${income.toFixed(2)}</h2>
        </div>
        
        <div style={{ background: 'var(--expense-bg)', padding: '1.25rem', border: '1px solid var(--expense-border)', borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <TrendingDown size={16} color="var(--expense-color)" />
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontFamily: 'var(--font-body)' }}>Expense</h3>
          </div>
          <h2 style={{ color: 'var(--expense-color)', fontSize: '1.8rem' }}>${expense.toFixed(2)}</h2>
        </div>
      </div>
    </div>
  );
};

export default Header;
