import type { ReactNode } from 'react';

interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
}

export default function List<T>({ items, renderItem, keyExtractor, emptyMessage = 'No hay elementos' }: ListProps<T>) {
  if (items.length === 0) {
    return <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem' }}>{emptyMessage}</p>;
  }

  return (
    <div className="list-demo">
      {items.map((item, index) => (
        <div key={keyExtractor(item)} className="list-item-ts">
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}
