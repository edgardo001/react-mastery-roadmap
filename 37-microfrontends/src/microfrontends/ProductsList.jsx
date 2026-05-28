import { useState, useEffect } from 'react';
import { microBus } from '../shared/EventBus';

const fakeProducts = [
  { id: 1, name: 'Laptop Pro', price: 2400, stock: 12 },
  { id: 2, name: 'Mouse Inalámbrico', price: 45, stock: 87 },
  { id: 3, name: 'Teclado Mecánico', price: 120, stock: 34 },
  { id: 4, name: 'Monitor 27"', price: 450, stock: 19 },
];

const fakeLoad = () => new Promise(r => setTimeout(() => r(fakeProducts), 500));

export function ProductsList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fakeLoad().then(data => { setProducts(data); setLoading(false); });
  }, []);

  const notifyUserSelect = (productId) => {
    microBus.emit('user.selected', { userId: productId });
  };

  if (loading) return <div className="loading">Cargando Productos...</div>;

  return (
    <div className="mf-border">
      <span className="mf-label">Microfrontend: Products</span>
      <h2>Productos</h2>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p style={{ color: '#4ade80', fontSize: '1.25rem', fontWeight: 600 }}>${p.price}</p>
            <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Stock: {p.stock}</p>
            <button style={{ marginTop: '0.5rem' }} onClick={() => notifyUserSelect(p.id)}>
              Seleccionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
