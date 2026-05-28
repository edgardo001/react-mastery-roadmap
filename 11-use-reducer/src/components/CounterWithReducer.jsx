import { useReducer } from 'react';
import { counterReducer, counterInitial } from '../reducers/counterReducer';

export default function CounterWithReducer() {
  const [state, dispatch] = useReducer(counterReducer, counterInitial);

  return (
    <div className="demo-card">
      <h2>🧮 Contador con Reducer</h2>
      <div className="counter-display">{state.count}</div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-sm btn-warning" onClick={() => dispatch({ type: 'DECREMENT', payload: 5 })}>--5</button>
        <button className="btn btn-sm" onClick={() => dispatch({ type: 'DECREMENT' })}>-1</button>
        <button className="btn btn-sm btn-success" onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button>
        <button className="btn btn-sm btn-info" onClick={() => dispatch({ type: 'INCREMENT', payload: 5 })}>+5</button>
        <button className="btn btn-sm btn-danger" onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      </div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <input
          type="number"
          value={state.count}
          onChange={e => dispatch({ type: 'SET', payload: Number(e.target.value) })}
          style={{ width: 100, textAlign: 'center' }}
        />
        <span className="text-muted" style={{ fontSize: '0.85rem' }}>Escribe un valor para usar SET</span>
      </div>
    </div>
  );
}
