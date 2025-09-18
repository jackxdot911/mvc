import { useState, useEffect } from 'react';

const ProductView = ({ controller }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    controller.loadProducts();
  }, []);

  const renderProducts = (productList) => {
    setProducts(productList);
  };

  const updateCart = (cartItems, total) => {
    setCart(cartItems);
    setCartTotal(total);
  };

  controller.view = { renderProducts, updateCart };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product Listing</h1>
      
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
        <h3>Cart ({cart.length} items) - Total: ${cartTotal.toFixed(2)}</h3>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{item.title} x {item.quantity}</span>
            <button onClick={() => controller.removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <p>{product.description.substring(0, 100)}...</p>
            <button onClick={() => controller.addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductView;