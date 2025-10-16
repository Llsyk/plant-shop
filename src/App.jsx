import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import ProductList from "./pages/ProductList";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
  );
}
