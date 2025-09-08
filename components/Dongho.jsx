import React, { useState, useEffect } from 'react';
function Dongho({ time }) {
  return <h2>{time}</h2>;
}

function gio() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return <Dongho time={time} />;
}

export default gio;
