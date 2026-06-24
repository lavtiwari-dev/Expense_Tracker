import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const ExpenseChart = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  
  if (expenses.length === 0) {
    return (
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <p style={{ color: 'var(--text-secondary)', position: 'relative', zIndex: 1, fontStyle: 'italic' }}>No expenditure data to display</p>
      </div>
    );
  }

  // Aggregate expenses by description
  const dataMap = expenses.reduce((acc, curr) => {
    if (!acc[curr.description]) {
      acc[curr.description] = 0;
    }
    acc[curr.description] += curr.amount;
    return acc;
  }, {});

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  }));

  // Vibrant, modern neon color palette
  const COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#F43F5E', '#F59E0B', '#10B981', '#06B6D4', '#6366F1'];

  return (
    <div className="glass-panel" style={{ height: '350px' }}>
      <div style={{position: 'relative', zIndex: 1, height: '100%'}}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>Expenditure Breakdown</h2>
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              stroke="var(--bg-panel)"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(15, 23, 42, 0.9)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  backdropFilter: 'blur(8px)'
                }} 
                itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;
