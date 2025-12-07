import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function Cart() {
  const { cart, submitOrder } = useContext(StoreContext);

  return (
    <div>
      <h2>Cart</h2>
      {cart.map((item, i) => (
        <div key={i} className="ba pa2 mv2">
          {item.name}
        </div>
      ))}
      {cart.length > 0 && <button onClick={submitOrder}>Submit Order</button>}
    </div>
  );
}
