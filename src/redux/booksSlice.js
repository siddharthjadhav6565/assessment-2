import { createSlice } from "@reduxjs/toolkit";
import { allBooks } from "../data/books";

const booksSlice = createSlice({
  name: "books",
  initialState: {
    list: [...allBooks], // preloaded dummy data
  },
  reducers: {
    addBook: (state, action) => {
      // Newly added books should appear FIRST
      state.list.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
