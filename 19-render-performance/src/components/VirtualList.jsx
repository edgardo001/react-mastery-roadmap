import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1} — Elemento #${i + 1} para virtualización`,
  amount: (Math.random() * 10000).toFixed(2),
  category: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
}));

export default function VirtualList({ renderCount }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 52,
    overscan: 10,
  });

  return (
    <div className="list-container">
      <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #292524', fontSize: '0.8rem', color: '#78716c' }}>
        {items.length} items (virtualizados) • Render #{renderCount}
      </div>
      <div ref={parentRef} className="virtual-list">
        <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
          {virtualizer.getVirtualItems().map(virtualItem => {
            const item = items[virtualItem.index];
            return (
              <div
                key={item.id}
                className="list-item"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: virtualItem.size,
                  transform: `translateY(${virtualItem.start}px)`,
                }}
              >
                <span className="index">{String(virtualItem.index + 1).padStart(5, '0')}</span>
                <span className="title">{item.title}</span>
                <span className="amount">${item.amount}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
