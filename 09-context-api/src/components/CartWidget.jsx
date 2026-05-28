import { useCart } from '../context/CartContext';

export default function CartWidget() {
  const { totalItems } = useCart();

  if (totalItems === 0) return null;

  return (
    <button className="cart-widget" title="Carrito">
      🛒<span className="cart-badge">{totalItems}</span>
    </button>
  );
}
