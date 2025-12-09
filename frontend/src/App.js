import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/products`);
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const incrementQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrementQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Durga&apos;s E-commerce Store</h1>
      </header>
      <main className="main">
        <section className="products-section">
          <h2>Products</h2>
          <div className="products-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} addToCart={addToCart} />
            ))}
          </div>
        </section>
        <section className="cart-section">
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            incrementQty={incrementQty}
            decrementQty={decrementQty}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
