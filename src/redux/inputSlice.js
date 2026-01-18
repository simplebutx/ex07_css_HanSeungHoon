import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  username: "",
  password: "",
};

const inputSlice = createSlice({
  name: "input",
  initialState,
  reducers: {
    setUsername(state, action) {
      state.username = action.payload;
    },
    setPassword(state, action) {
      state.password = action.payload;
    },
    resetInput(state) {
      state.username = "";
      state.password = "";
    },
  },
});

export const { setUsername, setPassword, resetInput } = inputSlice.actions;
export default inputSlice.reducer;
