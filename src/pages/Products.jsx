
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useState } from "react";

function Products() {
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");

  const products = [
    { id: 1, name: "Bim bim ", price: 15000 },
    { id: 2, name: "Bút", price: 5000 },
    { id: 3, name: "Sách", price: 20000 }
  ];

  const handleAdd = (p) => {
    dispatch(addToCart(p));
    setMessage(`${p.name} đã được thêm vào giỏ hàng!`);
    setTimeout(() => setMessage(""), 2000); // 
  };

  return (
    <div>
      <h1>📱 Danh sách sản phẩm</h1>

      {message && <div className="alert">{message}</div>}

      {products.map((p) => (
        <div key={p.id}>
          {p.name} - {p.price.toLocaleString()}₫
          <button onClick={() => handleAdd(p)}>Thêm vào giỏ</button>
        </div>
      ))}
    </div>
  );
}

export default Products;
