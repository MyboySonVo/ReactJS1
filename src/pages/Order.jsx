
import { useSelector, useDispatch } from "react-redux";
import { removeOrder } from "../redux/orderSlice";

const Order = () => {
  const orders = useSelector((state) => state.order.list);
  const dispatch = useDispatch();

  return (
    <div className="order-page">
      <h2>📦 Đơn mua</h2>
      {orders.length === 0 ? (
        <p>Chưa có đơn nào.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-item">
            <h3>🆔 Mã đơn: {order.id}</h3>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.quantity} = {item.price * item.quantity}đ
                </li>
              ))}
            </ul>
            <strong>💰 Tổng: {order.total}đ</strong>
            <br />
            <button
              className="cancel-btn"
              onClick={() => dispatch(removeOrder(order.id))}
            >
              ❌ Hủy đơn
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Order;
