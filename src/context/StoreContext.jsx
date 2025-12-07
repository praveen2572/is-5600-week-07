import { createContext, useState, useEffect } from "react";

export const StoreContext = createContext();

const API = "https://zany-goggles-74pq5r9v9wx2r97r-4000.app.github.dev/";

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(API + "/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    fetch(API + "/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  const addToCart = (p) => setCart([...cart, p]);

  const submitOrder = () => {
    fetch(API + "/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart }),
    })
      .then((res) => res.json())
      .then((order) => {
        setOrders([...orders, order]);
        setCart([]);
      });
  };

  return (
    <StoreContext.Provider
      value={{ products, cart, orders, addToCart, submitOrder }}
    >
      {children}
    </StoreContext.Provider>
  );
}
