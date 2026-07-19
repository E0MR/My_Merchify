import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: localStorage.getItem("currentUser") ? true : false,
  user: localStorage.getItem("currentUser")
    ? JSON.parse(localStorage.getItem("currentUser"))
    : null,
  loading: false,
  registerError: null,
  loginError: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.registerError = null;
      state.loginError = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.registerError = action.payload;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.loginError = action.payload;
    },
    clearErrors: (state) => {
      state.registerError = null;
      state.loginError = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      localStorage.removeItem("currentUser");
    },
  },
});

export const {
  authStart,
  loginSuccess,
  loginFailure,
  registerSuccess,
  registerFailure,
  clearErrors,
  logout,
} = authSlice.actions;
export default authSlice.reducer;
