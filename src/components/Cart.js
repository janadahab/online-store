import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  if (!items.length) {
    return (
      <div>
        <h1>Your Cart</h1>
        <p>Your cart is currently empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>
      <div className="cart-items">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
            <div className="cart-item-details">
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)}</p>
              <div className="cart-item-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                <button className="remove-button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <strong>Total:</strong> ${totalPrice.toFixed(2)}
      </div>
      <button type="button" className="clear-cart-button" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;
