import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  reviews: [],
};

export const addReview = createAsyncThunk('/order/addReview',
     async (formdata) => {
  const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/shopping/review/add`,formdata)
  return result.data;
});






export const getTheReview = createAsyncThunk('/order/getTheReview',
  async (id) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/review/${id}`
    );
    return result.data;
  }
);

const reviewSlice = createSlice({
  name: "reviewSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTheReview.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTheReview.fulfilled, (state, action) => {
        (state.isLoading = false), (state.reviews = action.payload.data);
      })
      .addCase(getTheReview.rejected, (state) => {
        (state.isLoading = false), (state.reviews = []);
      });
  },
});

export default reviewSlice.reducer;
