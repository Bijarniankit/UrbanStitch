import { createSlice } from "@reduxjs/toolkit";

// Load wishlist from localStorage if exists
const savedWishlist = localStorage.getItem("urbanWishlist");

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: savedWishlist ? JSON.parse(savedWishlist) : [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      const newItem = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === newItem.id
      );

      if (!existingItem) {
        state.items.push(newItem);
      }
    },

    removeFromWishlist: (state, action) => {
      const id = action.payload;

      state.items = state.items.filter(
        (item) => item.id !== id
      );
    },

    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

// LocalStorage sync wrapper reducer
function wishlistReducer(state, action) {
  const newState = wishlistSlice.reducer(state, action);
  localStorage.setItem("urbanWishlist", JSON.stringify(newState.items));
  return newState;
}

export const { addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export default wishlistReducer;
