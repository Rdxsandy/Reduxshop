import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slieces/CartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
