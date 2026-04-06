import { createSlice } from "@reduxjs/toolkit";

const initialRole = localStorage.getItem("role") || "admin";

const roleSlice = createSlice({
  name: "role",
  initialState: {
    role: initialRole,
  },
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
      localStorage.setItem("role", action.payload);
    },
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;