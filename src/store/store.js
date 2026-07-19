import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/authSlice";
import cartReducer from "./Slices/cartSlice";
import alertReducer from "./Slices/alertSlice";
import themeReducer from "./Slices/themeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    alert: alertReducer,
    theme: themeReducer,
  },
});
