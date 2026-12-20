import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const qty = Number(action.payload.quantity) || 1;
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity = Number(existingItem.quantity || 1) + qty;
      } else {
        state.push({
          ...action.payload,
          price: Number(action.payload.price),
          quantity: qty,
        });
      }
    },

    incrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );
      if (item) {
        item.quantity = Number(item.quantity || 1) + 1;
      }
    },

    decrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );
      if (item && Number(item.quantity) > 1) {
        item.quantity = Number(item.quantity) - 1;
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload.name
      );
    },

    clearCart: () => [],
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;