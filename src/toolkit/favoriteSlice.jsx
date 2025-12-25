import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  favorite: JSON.parse(localStorage.getItem("favorite")) || [],
};

export const domikFavoriteSlice = createSlice({
  name: "FAVORITE",
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const existingIndex = state.favorite.findIndex(
        (el) => el._id === action.payload._id
      );
      if (existingIndex === -1) {
        state.favorite.push(action.payload);
      } else {
        state.favorite.splice(existingIndex, 1);
      }

      localStorage.setItem("favorite", JSON.stringify(state.favorite));
    },
    deleteFavorite(state, action) {
      let res = state.favorite.filter((el) => el._id !== action.payload);
      state.favorite = res;
      localStorage.setItem("favorite", JSON.stringify(res));
    },
  },
});

export const { toggleFavorite, deleteFavorite } = domikFavoriteSlice.actions;
export default domikFavoriteSlice.reducer;
