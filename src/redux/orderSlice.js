import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    list: [],
  },
  reducers: {
    addOrder: (state, action) => {
      const order = {
        id: Date.now(), // id duy nhất
        ...action.payload,
      };
      state.list.push(order);
    },
    removeOrder: (state, action) => {
      state.list = state.list.filter((order) => order.id !== action.payload);
    },
  },
});

export const { addOrder, removeOrder } = orderSlice.actions;
export default orderSlice.reducer;
