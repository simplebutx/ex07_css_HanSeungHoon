import { createSlice } from "@reduxjs/toolkit";
import { memberListThunk } from "../service/authThunk";

const memberDataSlice = createSlice({
  name: "memberData",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(memberListThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(memberListThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(memberListThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      });
  },
});

export default memberDataSlice.reducer;
