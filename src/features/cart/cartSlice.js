import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const updateTotals = (state) => {
  state.totalQuantity = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  state.totalPrice = state.cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existing = state.cartItems.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity++;
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });
      }

      updateTotals(state);
    },

    removeFromCart(state, action) {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );

      updateTotals(state);
    },

    increaseQuantity(state, action) {
      const item = state.cartItems.find((item) => item.id === action.payload);

      if (item) {
        item.quantity++;
      }

      updateTotals(state);
    },

    decreaseQuantity(state, action) {
      const item = state.cartItems.find((item) => item.id === action.payload);

      if (!item) return;

      if (item.quantity === 1) {
        state.cartItems = state.cartItems.filter(
          (i) => i.id !== action.payload,
        );
      } else {
        item.quantity--;
      }

      updateTotals(state);
    },

    clearCart(state) {
      state.cartItems = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
