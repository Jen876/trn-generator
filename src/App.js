import React, { useState } from 'react';

function generateTRN() {
  // Generate 8 random digits
  const base = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10));
  
  // Calculate check digit using TRN validation rules
  const weights = [9, 8, 7, 6, 5, 4, 3, 2];
  const sum = base.reduce((acc, digit, index) => acc + (digit * weights[index]), 0);
  const remainder = sum % 11;
  let checkDigit = 11 - remainder;
  
  // If C equals 10 or 11, then C = 0
  if (checkDigit === 10 || checkDigit === 11) {
    checkDigit = 0;
  }
  
  return [...base, checkDigit].join('');
}

function App() {
  const [trns, setTrns] = useState([]);
  const [count, setCount] = useState(1);

  const handleGenerate = () => {
    const generated = [];
    for (let i = 0; i < count; i++) {
      generated.push(generateTRN());
    }
    setTrns(generated);
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>TRN Generator</h1>
      <div style={{ marginBottom: 20, textAlign: 'center' }}>
        <label style={{ marginRight: 10, fontSize: '16px' }}>
          Number of TRNs:
          <input 
            type="number" 
            min="1" 
            max="100" 
            value={count} 
            onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            style={{ marginLeft: 10, padding: '5px', fontSize: '16px', width: '80px' }}
          />
        </label>
      </div>
      <div style={{ textAlign: 'center' }}>
        <button onClick={handleGenerate} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Generate TRN{count > 1 ? 's' : ''}
        </button>
      </div>
      {trns.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <h3>Generated TRNs:</h3>
          <div style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            border: '1px solid #ccc', 
            padding: '10px',
            backgroundColor: '#f9f9f9'
          }}>
            {trns.map((trn, index) => (
              <div key={index} style={{ padding: '5px', fontSize: '18px', fontFamily: 'monospace' }}>
                {index + 1}. {trn}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
