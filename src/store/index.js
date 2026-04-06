import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "./transactionSlice";
import roleReducer from "./roleSlice";
import themeReducer from "./themeSlice";


export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    role: roleReducer,
    theme: themeReducer,
  },
});