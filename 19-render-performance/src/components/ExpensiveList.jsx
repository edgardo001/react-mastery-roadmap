import { memo } from 'react';

const items = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1} — ${['Producto', 'Servicio', 'Pedido', 'Usuario', 'Reporte'][i % 5]} #${i + 1}`,
  amount: (Math.random() * 1000).toFixed(2),
  category: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
}));

const ListRow = memo(function ListRow({ item, index }) {
  return (
    <div className="list-item">
      <span className="index">{String(index + 1).padStart(4, '0')}</span>
      <span className="title">{item.title}</span>
      <span className="amount">${item.amount}</span>
    </div>
  );
});

export default function ExpensiveList({ renderCount }) {
  return (
    <div className="list-container">
      <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #292524', fontSize: '0.8rem', color: '#78716c' }}>
        {items.length} items • Render #{renderCount}
      </div>
      {items.map((item, i) => (
        <ListRow key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}
