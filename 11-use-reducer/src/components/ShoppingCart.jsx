import { cartTotal } from '../reducers/cartReducer';

const PRODUCTS = [
  { id: 1, name: 'Camiseta React', price: 25 },
  { id: 2, name: 'Taza JS', price: 15 },
  { id: 3, name: 'Llavero Node', price: 8 },
  { id: 4, name: 'Poster TS', price: 20 },
  { id: 5, name: 'Sudadera Python', price: 45 },
];

export default function ShoppingCart({ state, dispatch }) {
  const { items } = state;
  const total = cartTotal(items);

  return (
    <div className="demo-card">
      <h2>🛒 Carrito de Compras</h2>

      <div className="row mb-1">
        {PRODUCTS.map(p => (
          <button key={p.id} className="btn btn-sm" onClick={() => dispatch({ type: 'ADD_ITEM', payload: p })}>
            + {p.name} (${p.price})
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>Carrito vacío</p>
        </div>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <div className="row" style={{ marginBottom: 0 }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty - 1 } })}
                      >−</button>
                      <span>{item.qty}</span>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty + 1 } })}
                      >+</button>
                    </div>
                  </td>
                  <td>${item.price * item.qty}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                    >✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700 }}>Total: ${total}</span>
            <button className="btn btn-sm btn-warning" onClick={() => dispatch({ type: 'CLEAR' })}>Vaciar Carrito</button>
          </div>
        </>
      )}
    </div>
  );
}
