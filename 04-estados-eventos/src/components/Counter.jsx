import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="component-card">
      <h3>Contador</h3>
      <p className="counter-value">{count}</p>
      <div className="button-row">
        <button onClick={() => setCount(prev => prev - 10)}>-10</button>
        <button onClick={() => setCount(prev => prev - 1)}>-1</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(prev => prev + 1)}>+1</button>
        <button onClick={() => setCount(prev => prev + 10)}>+10</button>
      </div>
    </div>
  );
};

export default Counter;
