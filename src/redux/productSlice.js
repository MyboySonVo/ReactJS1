import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient"; // ✅ kiểm tra lại đường dẫn

// async thunk gọi API
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await axiosClient.get("/products");

    // Kiểm tra API trả về gì
    if (Array.isArray(res.data)) {
      return res.data; // trường hợp API chuẩn REST trả về { data: [...] }
    }
    if (Array.isArray(res)) {
      return res; // trường hợp API trả về trực tiếp [...]
    }
    return [];
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default productSlice.reducer;
