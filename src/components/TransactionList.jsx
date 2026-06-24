import React from 'react';
import { Trash2 } from 'lucide-react';

const TransactionList = ({ transactions, onDelete }) => {
  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{position: 'relative', zIndex: 1}}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>Transaction History</h2>
        
        {sortedTransactions.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem', fontStyle: 'italic' }}>
            No entries found in the ledger.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {sortedTransactions.map((t) => (
              <div 
                key={t.id} 
                className="transaction-item"
                style={{ 
                  background: 'transparent', 
                  padding: '1.25rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.2rem', fontFamily: 'var(--font-body)', wordBreak: 'break-word' }}>{t.description}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {new Date(t.date).toLocaleDateString()}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ 
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    fontWeight: 600, 
                    color: t.type === 'income' ? 'var(--income-color)' : 'var(--expense-color)' 
                  }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                  <button 
                    onClick={() => onDelete(t.id)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--border-dark)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.2rem',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--expense-color)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'var(--border-dark)'}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionList;
