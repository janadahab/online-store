import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { items, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch('https://dummyjson.com/products?limit=12')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const getQuantity = (productId) => {
    const item = items.find((i) => i.id === productId);
    return item ? item.quantity : 0;
  };

  if (loading) {
    return (
      <div className="products-status">
        <div className="spinner" />
        <p>Loading products…</p>
      </div>
    );
  }

  if (error) {
    return <div className="products-status error">Error loading products: {error}</div>;
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Products</h1>
        <span className="products-count">{products.length} items</span>
      </div>
      <div className="product-grid">
        {products.map((product) => {
          const quantity = getQuantity(product.id);
          const hasDiscount = product.discountPercentage > 0;
          const originalPrice = hasDiscount
            ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
            : null;

          return (
            <div key={product.id} className="product-card">
              {hasDiscount && (
                <span className="discount-badge">-{Math.round(product.discountPercentage)}%</span>
              )}
              <div className="product-image-wrap">
                <img src={product.thumbnail} alt={product.title} className="product-image" />
              </div>
              <div className="product-details">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.title}</h3>
                <div className="product-rating">
                  <span className="stars">★</span>
                  <span>{product.rating?.toFixed(1)}</span>
                </div>
                <div className="product-price-row">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  {hasDiscount && <span className="product-price-original">${originalPrice}</span>}
                </div>
                {quantity === 0 ? (
                  <button type="button" className="add-to-cart-button" onClick={() => addToCart(product)}>
                    Add to cart
                  </button>
                ) : (
                  <div className="product-quantity-stepper">
                    <button type="button" onClick={() => updateQuantity(product.id, quantity - 1)}>−</button>
                    <span>{quantity}</span>
                    <button type="button" onClick={() => updateQuantity(product.id, quantity + 1)}>+</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Products;