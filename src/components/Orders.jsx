import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function Orders() {
  const { orders } = useContext(StoreContext);

  return (
    <div>
      <h2>Orders</h2>
      {orders.map((o) => (
        <div key={o.id} className="ba pa2 mv2">
          <p>Order #{o.id}</p>
          {o.items.map((item, i) => (
            <div key={i}>{item.name}</div>
          ))}
        </div>
      ))}
    </div>
  );
}
