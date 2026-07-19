import { createSlice } from "@reduxjs/toolkit";

const getCurrentUserId = () => {
  const userString = localStorage.getItem("currentUser");
  if (userString) {
    try {
      const user = JSON.parse(userString);
      return user.id || "unauthorized";
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return "unauthorized";
    }
  }
  return "unauthorized";
};

const getInitialCartItems = () => {
  const userId = getCurrentUserId();
  if (userId === "unauthorized") return [];

  const storedCart = localStorage.getItem(`cartItems_${userId}`);
  return storedCart ? JSON.parse(storedCart) : [];
};

const initialState = {
  cartItems: getInitialCartItems(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    syncUserCart: (state) => {
      state.cartItems = getInitialCartItems();
    },
    addToCart: (state, action) => {
      const itemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (itemIndex >= 0) {
        state.cartItems[itemIndex].quantity += 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
      const userId = getCurrentUserId();
      localStorage.setItem(
        `cartItems_${userId}`,
        JSON.stringify(state.cartItems),
      );
    },
    decreaseCart: (state, action) => {
      const itemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (itemIndex >= 0) {
        if (state.cartItems[itemIndex].quantity > 1) {
          state.cartItems[itemIndex].quantity -= 1;
        }
      }
      const userId = getCurrentUserId();
      localStorage.setItem(
        `cartItems_${userId}`,
        JSON.stringify(state.cartItems),
      );
    },
    updateCartQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const itemIndex = state.cartItems.findIndex((item) => item.id === id);

      if (itemIndex >= 0) {
        // Guarantee value is at least 1
        const cleanQuantity = parseInt(quantity, 10);
        state.cartItems[itemIndex].quantity =
          cleanQuantity >= 1 ? cleanQuantity : 1;
      }

      const userId = getCurrentUserId();
      localStorage.setItem(
        `cartItems_${userId}`,
        JSON.stringify(state.cartItems),
      );
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item && item.id !== action.payload,
      );

      const userId = getCurrentUserId();
      localStorage.setItem(
        `cartItems_${userId}`,
        JSON.stringify(state.cartItems),
      );
    },
    clearCart: (state) => {
      state.cartItems = [];
      const userId = getCurrentUserId();
      localStorage.setItem(
        `cartItems_${userId}`,
        JSON.stringify(state.cartItems),
      );
    },
  },
});

export const {
  addToCart,
  decreaseCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  syncUserCart,
} = cartSlice.actions;
export default cartSlice.reducer;
