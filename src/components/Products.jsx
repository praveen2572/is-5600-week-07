import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function Products() {
  const { products, addToCart } = useContext(StoreContext);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id} className="ba pa2 mv2 flex justify-between">
          <span>{p.name} - ${p.price}</span>
          <button onClick={() => addToCart(p)}>Add</button>
        </div>
      ))}
    </div>
  );
}
