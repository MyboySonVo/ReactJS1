import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/cartSlice";
import orderReducer from "./redux/orderSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: orderReducer,
  },
});

export default store;
