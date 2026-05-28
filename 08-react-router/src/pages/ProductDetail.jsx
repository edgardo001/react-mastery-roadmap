import { useParams, useNavigate } from 'react-router-dom';

const products = {
  1: { name: 'Laptop Pro', price: 1299.99, description: 'Laptop de alto rendimiento con 32GB RAM y 1TB SSD.' },
  2: { name: 'Monitor 27" 4K', price: 499.99, description: 'Monitor UHD con panel IPS y 99% sRGB.' },
  3: { name: 'Teclado Mecánico', price: 89.99, description: 'Teclado RGB con switches Cherry MX Blue.' },
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products[id];

  if (!product) {
    return (
      <div className="page">
        <h2>Producto no encontrado</h2>
        <p>El producto con ID "{id}" no existe.</p>
        <button className="back-btn" onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    );
  }

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Volver</button>
      <div className="product-detail-card">
        <div className="product-detail-image">{product.name.charAt(0)}</div>
        <h2>{product.name}</h2>
        <p className="product-detail-price">${product.price.toFixed(2)}</p>
        <p className="product-detail-desc">{product.description}</p>
        <p className="product-detail-id">ID: {id}</p>
      </div>
    </div>
  );
};

export default ProductDetail;
