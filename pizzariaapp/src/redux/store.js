import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/createSlice.js";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
