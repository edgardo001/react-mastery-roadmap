const ProductList = ({ products, view }) => {
  const noResults = products.length === 0;

  if (noResults) {
    return (
      <div className="no-results">
        <span className="no-results-icon">🔍</span>
        <p>No se encontraron resultados</p>
      </div>
    );
  }

  return (
    <div className={`product-list ${view}`}>
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-image">
            {product.image ? (
              <img src={product.image} alt={product.name} />
            ) : (
              <div className="product-image-placeholder">
                {product.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-price">${product.price.toFixed(2)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
