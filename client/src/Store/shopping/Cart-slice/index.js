import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  cartList: [],
};


export const toAddTheItemsIntoCart = createAsyncThunk(
  "cart/toAddTheItemsIntoCart",
  async ({ userId, productId, quantity }) => {
    const result = await axios.post(
       `${import.meta.env.VITE_API_URL}/api/shopping/cart/add`,
      {
        userId,
        productId,
        quantity,
      }
    );
    return result?.data;
  }
);
export const toFetchTheItemsFromCart = createAsyncThunk(
  "/cart/toFetchTheItemsFromCart",
  async (userId) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/cart/get/${userId}`
    );
    return result?.data;
  }
);

export const toUpdateTheCart = createAsyncThunk(
  "/cart/toUpdateTheCart",
  async ({ userId, productId, quantity }) => {
    const result = await axios.put(
      `${import.meta.env.VITE_API_URL}/api/shopping/cart/update`,
      {
        userId,
        productId,
        quantity,
      }
    );
    return result?.data;
  }
);
export const toDeleteTheCart = createAsyncThunk(
  "cart/toDeleteTheCart",
  async ({ userId, productId }) => {
    const result = await axios.delete(
     `${import.meta.env.VITE_API_URL}/api/shopping/cart/${userId}/${productId}`
    );
    return result?.data;
  }
);

const shoppingCartSlice = createSlice({
  name: "shopCart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(toAddTheItemsIntoCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toAddTheItemsIntoCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartList = action.payload.data;
      })
      .addCase(toAddTheItemsIntoCart.rejected, (state) => {
        state.isLoading = false;
        state.cartList = [];
      })
      .addCase(toFetchTheItemsFromCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toFetchTheItemsFromCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartList = action.payload.data;
      })
      .addCase(toFetchTheItemsFromCart.rejected, (state) => {
        state.isLoading = false;
        state.cartList = [];
      })
      .addCase(toUpdateTheCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toUpdateTheCart.fulfilled, (state, action) => {
        console.log(action,'acction');
        state.isLoading = false;
        state.cartList = action.payload.data
      })
      .addCase(toUpdateTheCart.rejected, (state) => {
        state.isLoading = false;
        state.cartList = [];
      })
      .addCase(toDeleteTheCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(toDeleteTheCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartList = action.payload.data;
      })
      .addCase(toDeleteTheCart.rejected, (state) => {
        state.isLoading = false;
        state.cartList = [];
      });
  },
});

export default shoppingCartSlice.reducer;
