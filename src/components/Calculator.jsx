import React, { useState } from 'react';
import { Calculator as CalcIcon, X } from 'lucide-react';

const Calculator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState('');

  const handleInput = (val) => {
    setDisplay(prev => prev + val);
  };

  const calculate = () => {
    try {
      // Simple safe evaluation
      const sanitized = display.replace(/[^-()\d/*+.]/g, '');
      const evaluated = new Function('return ' + sanitized)();
      if (evaluated === undefined || isNaN(evaluated) || !isFinite(evaluated)) {
        setResult('Error');
      } else {
        setResult(evaluated.toString());
        setDisplay(evaluated.toString());
      }
    } catch (e) {
      setResult('Error');
    }
  };

  const clear = () => {
    setDisplay('');
    setResult('');
  };

  return (
    <>
      <button 
        className="calc-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Calculator"
      >
        <CalcIcon size={24} />
      </button>

      {isOpen && (
        <div className="glass-panel calculator-widget">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Calculator</h3>
            <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
              <X size={20} />
            </button>
          </div>
          
          <div className="calc-display">
            <div className="calc-result">{result || display || '0'}</div>
          </div>
          
          <div className="calc-grid">
            <button className="calc-btn calc-action" onClick={clear}>C</button>
            <button className="calc-btn calc-action" onClick={() => handleInput('(')}>(</button>
            <button className="calc-btn calc-action" onClick={() => handleInput(')')}>)</button>
            <button className="calc-btn calc-op" onClick={() => handleInput('/')}>/</button>
            
            <button className="calc-btn" onClick={() => handleInput('7')}>7</button>
            <button className="calc-btn" onClick={() => handleInput('8')}>8</button>
            <button className="calc-btn" onClick={() => handleInput('9')}>9</button>
            <button className="calc-btn calc-op" onClick={() => handleInput('*')}>*</button>
            
            <button className="calc-btn" onClick={() => handleInput('4')}>4</button>
            <button className="calc-btn" onClick={() => handleInput('5')}>5</button>
            <button className="calc-btn" onClick={() => handleInput('6')}>6</button>
            <button className="calc-btn calc-op" onClick={() => handleInput('-')}>-</button>
            
            <button className="calc-btn" onClick={() => handleInput('1')}>1</button>
            <button className="calc-btn" onClick={() => handleInput('2')}>2</button>
            <button className="calc-btn" onClick={() => handleInput('3')}>3</button>
            <button className="calc-btn calc-op" onClick={() => handleInput('+')}>+</button>
            
            <button className="calc-btn" onClick={() => handleInput('0')} style={{ gridColumn: 'span 2' }}>0</button>
            <button className="calc-btn" onClick={() => handleInput('.')}>.</button>
            <button className="calc-btn calc-equal" onClick={calculate}>=</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Calculator;
