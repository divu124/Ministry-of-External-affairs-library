import { configureStore, createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: { id: 1, userName: "admin", roleName: "SUPER ADMIN" },
  },
  reducers: {},
});

export const store = configureStore({
  reducer: { auth: authSlice.reducer },
});
