import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  shoppingListProducts: [],
  detailsOfProducts: null,
};

export const toGetTheProductDetails = createAsyncThunk(
  "/products/toGetTheProductDetails",
  async (id) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/products/get/${id}`
    );
    return result?.data;
  }
);


export const toGetTheFilteredProducts = createAsyncThunk(
  "/products/getTheProducts",
  async ({ filterParams, sortParams }) => {
    const query = new URLSearchParams({
      ...filterParams,
      sortBy: sortParams,
    });
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/products/get?${query}`
    );
    return result?.data;
  }
);

const shoppingProductSlice = createSlice({
  name: "shopProduct",
  initialState,
  reducers: {
    setProductDetails: (state) =>{
      state.detailsOfProducts = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(toGetTheFilteredProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toGetTheFilteredProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.shoppingListProducts = action.payload.data;
      })
      .addCase(toGetTheFilteredProducts.rejected, (state) => {
        (state.isLoading = false), (state.shoppingListProducts = []);
      })
      .addCase(toGetTheProductDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toGetTheProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.detailsOfProducts = action.payload.data;
      })
      .addCase(toGetTheProductDetails.rejected, (state) => {
        (state.isLoading = false), (state.detailsOfProducts = null);
      });
  },
});

export const {setProductDetails} = shoppingProductSlice.actions
export default shoppingProductSlice.reducer;
