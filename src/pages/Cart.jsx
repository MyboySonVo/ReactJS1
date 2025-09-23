
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../redux/cartSlice";
import { addOrder } from "../redux/orderSlice";

const Cart = () => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleOrder = () => {
    if (cart.length === 0) {
      alert("🛒 Giỏ hàng đang trống!");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Thêm vào đơn mua
    dispatch(addOrder({ items: cart, total }));

    // Xóa giỏ hàng
    dispatch(clearCart());

    alert("✅ Đặt mua thành công!");
  };

  return (
    <div className="cart-page">
      <h2>🛒 Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Chưa có sản phẩm trong giỏ.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>
                {item.name} - {item.price}đ
              </span>
              <div>
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>➖</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item.id))}>➕</button>
                <button onClick={() => dispatch(removeFromCart(item.id))}>❌ Xóa</button>
              </div>
            </div>
          ))}

          <button className="order-btn" onClick={handleOrder}>
            🛍️ Đặt mua
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
