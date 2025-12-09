import React, { useMemo } from "react";

const Cart = ({ cart, removeFromCart, incrementQty, decrementQty }) => {
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 && <p>No items in cart.</p>}
      {cart.map((item) => (
        <div key={item._id} className="cart-item">
          <div>
            <h4>{item.name}</h4>
            <p>₹ {item.price}</p>
          </div>
          <div className="cart-actions">
            <button onClick={() => decrementQty(item._id)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => incrementQty(item._id)}>+</button>
            <button onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        </div>
      ))}
      <hr />
      <h3>Total: ₹ {total}</h3>
      <button disabled={cart.length === 0}>Checkout (Demo)</button>
    </div>
  );
};

export default Cart;
