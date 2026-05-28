import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const PRODUCTS = [
  { id: 1, name: 'Camiseta React', price: 25 },
  { id: 2, name: 'Taza JS', price: 15 },
  { id: 3, name: 'Llavero Node', price: 8 },
  { id: 4, name: 'Poster TypeScript', price: 20 },
  { id: 5, name: 'Sudadera Python', price: 45 },
  { id: 6, name: 'Gorra Git', price: 18 },
];

export default function Home() {
  const { user } = useAuth();
  const { addItem, items, removeItem, totalPrice } = useCart();

  return (
    <div>
      <h1 className="page-title">Tienda Context API</h1>
      <p className="page-subtitle">
        {user ? `Bienvenido, ${user.name}` : 'Inicia sesión para comprar'}
      </p>

      <div className="products-grid">
        {PRODUCTS.map(product => {
          const inCart = items.find(i => i.id === product.id);
          return (
            <div className="product-card" key={product.id}>
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              {inCart ? (
                <button className="btn btn-sm btn-success" onClick={() => removeItem(product.id)}>
                  ✓ En carrito ({inCart.qty})
                </button>
              ) : (
                <button className="btn btn-sm" onClick={() => addItem(product)}>
                  Agregar
                </button>
              )}
            </div>
          );
        })}
      </div>

      {items.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Resumen del Carrito</h2>
          {items.map(item => (
            <div key={item.id} className="info-row">
              <span className="info-label">{item.name} x{item.qty}</span>
              <span className="info-value">${item.price * item.qty}</span>
              <button className="btn btn-sm btn-warning" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          ))}
          <p style={{ marginTop: '1rem', fontWeight: 700 }}>Total: ${totalPrice}</p>
        </div>
      )}
    </div>
  );
}
