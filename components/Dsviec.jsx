import React, { useState } from 'react';
import CongViec from './CongViec';

function Dsviec() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>Thêm</button>

      <ul>
        {tasks.map((task, index) => (
          <CongViec key={index} text={task} />
        ))}
      </ul>
    </div>
  );
}

export default Dsviec;
