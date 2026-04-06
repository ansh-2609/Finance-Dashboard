import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  transactions: JSON.parse(localStorage.getItem("transactions")) || [],
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.push(action.payload);
      localStorage.setItem(
        "transactions",
        JSON.stringify(state.transactions)
      );
    },

    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (t) => t.id !== action.payload
      );
      localStorage.setItem(
        "transactions",
        JSON.stringify(state.transactions)
      );
    },

    editTransaction: (state, action) => {
      const index = state.transactions.findIndex(
        (t) => t.id === action.payload.id
      );
      if (index !== -1) {
        state.transactions[index] = action.payload;
      }
      localStorage.setItem(
        "transactions",
        JSON.stringify(state.transactions)
      );
    },
  },
});

export const {
  addTransaction,
  deleteTransaction,
  editTransaction,
} = transactionSlice.actions;

export default transactionSlice.reducer;