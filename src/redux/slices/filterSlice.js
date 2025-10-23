import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filter",
  initialState: {
    selectedTags: [],
  },
  reducers: {
    toggleTagFilter: (state, action) => {
      const tags = Array.isArray(action.payload) ? action.payload : [action.payload];
      tags.forEach((tag) => {
        if (state.selectedTags.includes(tag)) {
          state.selectedTags = state.selectedTags.filter((t) => t !== tag);
        } else {
          state.selectedTags.push(tag);
        }
      });
    },
    clearFilters: (state) => {
      state.selectedTags = [];
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
  },
});

export const { toggleTagFilter, clearFilters,setSortOrder } = filterSlice.actions;
export default filterSlice.reducer;
