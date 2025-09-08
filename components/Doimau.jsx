import React, { useState } from 'react';

function Doimau() {
  const colors = ['red', 'green', 'blue', 'yellow'];
  const [color, setColor] = useState('white');

  return (
    <div>
      <div>
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{
              backgroundColor: 'transparent',
              color: '#333',            
              marginRight: 10,
              padding: '5px 10px',     
              cursor: 'pointer',
              borderRadius: '4px',
              fontWeight: 'bold',
            }}
          >
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      <div
        style={{
          marginTop: '20px',
          width: '200px',
          height: '200px',
          backgroundColor: color,
          textAlign: 'center',
          lineHeight: '200px',
          color: '#000',    
          fontWeight: 'bold',
        }}
      >
      </div>
    </div>
  );
}

export default Doimau;
