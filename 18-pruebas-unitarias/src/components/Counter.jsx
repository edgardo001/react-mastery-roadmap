import { useState } from 'react';

export default function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  return (
    <div>
      <div className="counter-value" data-testid="counter-value">{count}</div>
      <div className="counter-actions">
        <button className="btn btn-primary" onClick={() => setCount(c => c + 1)} data-testid="increment">+</button>
        <button className="btn btn-secondary" onClick={() => setCount(c => c - 1)} data-testid="decrement">-</button>
        <button className="btn btn-danger" onClick={() => setCount(0)} data-testid="reset">Reset</button>
      </div>
    </div>
  );
}
