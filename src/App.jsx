import { StoreProvider } from "./context/StoreContext";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

export default function App() {
  return (
    <StoreProvider>
      <div className="pa4">
        <h1>React + Node Lab</h1>
        <Products />
        <Cart />
        <Orders />
      </div>
    </StoreProvider>
  );
}
