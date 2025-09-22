import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Order";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <Link to="/products">📱 Sản phẩm</Link>
        <Link to="/cart">🛒 Giỏ hàng</Link>
        <Link to="/orders">📦 Đơn mua</Link>
      </div>

      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </Router>
  );
}

export default App;
