import React, { useState } from 'react';

function Demso() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Số hiện tại: {count}</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default Demso;
