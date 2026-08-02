import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add Pizza
    addToCart: (state, action) => {
      const item = action.payload;

      const exist = state.cartItems.find(
        (pizza) =>
          pizza.userEmail === item.userEmail &&
          pizza.id === item.id &&
          JSON.stringify([...pizza.ingredients].sort((a, b) => a.id - b.id)) ===
            JSON.stringify([...item.ingredients].sort((a, b) => a.id - b.id)),
      );

      if (exist) {
        exist.quantity++;
      } else {
        state.cartItems.push({
          cartId: crypto.randomUUID(),
          ...item,
          quantity: 1,
        });
      }
    },

    // Update Customized Pizza
    updateCartItem: (state, action) => {
      const { cartId, ingredients, ingredientsPrice, totalPrice } =
        action.payload;

      const item = state.cartItems.find((pizza) => pizza.cartId === cartId);

      if (item) {
        item.ingredients = ingredients;
        item.ingredientsPrice = ingredientsPrice;
        item.totalPrice = totalPrice;
      }
    },

    // Increase Quantity
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (pizza) => pizza.cartId === action.payload,
      );

      if (item) {
        item.quantity++;
      }
    },

    // Decrease Quantity
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (pizza) => pizza.cartId === action.payload,
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity--;
      } else {
        state.cartItems = state.cartItems.filter(
          (pizza) => pizza.cartId !== action.payload,
        );
      }
    },

    // Remove Pizza
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (pizza) => pizza.cartId !== action.payload,
      );
    },

    // Clear Current User Cart
    clearCart: (state, action) => {
      const email = action.payload;

      state.cartItems = state.cartItems.filter(
        (pizza) => pizza.userEmail !== email,
      );
    },
  },
});

export const {
  addToCart,
  updateCartItem,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
