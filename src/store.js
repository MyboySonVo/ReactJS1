import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import cartReducer from "./redux/cartSlice";
import orderReducer from "./redux/orderSlice";
import "./index.css";
import "./App.css";

// gom các reducer lại
const rootReducer = combineReducers({
  cart: cartReducer,
  order: orderReducer,
});

// config redux persist
const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);
