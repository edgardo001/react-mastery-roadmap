import { useState, useMemo, useCallback } from 'react';

export default function PerformanceDashboard() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  const expensiveComputation = useMemo(() => {
    let total = 0;
    for (let i = 0; i < 1000000; i++) {
      total += Math.sin(i) * Math.cos(i);
    }
    return total.toFixed(4);
  }, []);

  const addItem = useCallback(() => {
    setItems(prev => [...prev, { id: Date.now(), value: Math.random().toFixed(2) }]);
  }, []);

  const dashboardMetrics = useMemo(() => ({
    totalItems: items.length,
    average: items.length > 0 ? (items.reduce((s, i) => s + parseFloat(i.value), 0) / items.length).toFixed(2) : '0.00',
    expensiveResult: expensiveComputation,
  }), [items, expensiveComputation]);

  return (
    <div>
      <div className="stats-bar">
        <div className="stat-card">
          <div className="value">{dashboardMetrics.totalItems}</div>
          <div className="label">Items</div>
        </div>
        <div className="stat-card">
          <div className="value">{dashboardMetrics.average}</div>
          <div className="label">Promedio</div>
        </div>
        <div className="stat-card">
          <div className="value">{dashboardMetrics.expensiveResult.slice(0, 6)}</div>
          <div className="label">Cálculo pesado</div>
        </div>
        <div className="stat-card">
          <div className="value">{count}</div>
          <div className="label">Render count</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <button className="tab-btn" onClick={() => setCount(c => c + 1)}>Forzar re-render</button>
        <button className="tab-btn" onClick={addItem}>Añadir item (useCallback)</button>
      </div>
      <div className="list-container">
        {items.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#78716c' }}>
            Presiona "Añadir item" para ver useMemo en acción
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} className="list-item">
              <span className="index">#{item.id.toString().slice(-4)}</span>
              <span className="title">Item aleatorio</span>
              <span className="amount">${item.value}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
