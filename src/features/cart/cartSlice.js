import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // { [id]: { id, name, price, thumb, qty } }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const p = action.payload;
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, qty: 1 };
      }
    },
    increment(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decrement(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
    },
    removeItem(state, action) {
      delete state.items[action.payload];
    },
    clear(state) {
      state.items = {};
    },
  },
});

export const { addItem, increment, decrement, removeItem, clear } = cartSlice.actions;

// selectors
export const selectCartItems = (s) => Object.values(s.cart.items);
export const selectCartCount = (s) =>
  Object.values(s.cart.items).reduce((sum, it) => sum + it.qty, 0);
export const selectCartTotal = (s) =>
  Object.values(s.cart.items).reduce((sum, it) => sum + it.qty * it.price, 0);

export default cartSlice.reducer;
