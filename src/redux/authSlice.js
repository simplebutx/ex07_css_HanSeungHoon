import { createSlice } from "@reduxjs/toolkit";
import { loginThunk } from "../service/authThunk";
import { commonLoadingHandlers } from "./commonLoadingHandlers";

const storedUser = sessionStorage.getItem("auth");

const initialState = storedUser
  ? JSON.parse(storedUser)
  : {
      isLoggedIn: false,
      username: null,
      loading: false,
      error: null,
      result: 0,
    };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      sessionStorage.removeItem("auth");
      state.isLoggedIn = false;
      state.username = null;
      state.result = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        commonLoadingHandlers.pending(state);
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload.result;

        if (action.payload.result === 0) {
          state.isLoggedIn = true;
          state.username = action.payload.username;

          sessionStorage.setItem(
            "auth",
            JSON.stringify({
              isLoggedIn: true,
              username: action.payload.username,
              loading: false,
              error: null,
              result: 0,
            })
          );
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        commonLoadingHandlers.rejected(state, action);
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
