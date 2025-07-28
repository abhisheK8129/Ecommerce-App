import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  approvalURL: null,
  isLoading: false,
  orderId: null,
  orderList: [],
  orderDetails: null,
};

export const createNewOrder = createAsyncThunk(
  "/order/createNewOrder",
  async (orderData) => {
    const result = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/shopping/order/create`,
      orderData
    );
    return result.data;
  }
);

export const captureThePayment = createAsyncThunk(
  "/order/captureThePayment",
  async ({ paymentId, payerId, orderId }) => {
    const result = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/shopping/order/capture`,
      {
        paymentId,
        payerId,
        orderId,
      }
    );
    return result.data;
  }
);

export const GetAllOrderByUserId = createAsyncThunk(
  "/order/GetAllOrderByUserId ",
  async (userId) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/order/list/${userId}`
    );
    return result.data;
  }
);

export const GetTheOrderDetails = createAsyncThunk(
  "/order/toGetTheOrderDetails",
  async (id) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/shopping/order/details/${id}`
    );
    return result.data;
  }
);

const shoppingOrderSlice = createSlice({
  name: "shoppingOrderSlice",
  initialState,
  reducers: {
    resetOrderDetails: (state)=>
    {
      state.orderDetails = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createNewOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createNewOrder.fulfilled, (state, action) => {
          (state.isLoading = false),
          (state.approvalURL = action.payload.approvalURL);
          state.orderId = action.payload.orderId;
          sessionStorage.setItem("currentOrderId",JSON.stringify(action.payload.orderId));
      })
      .addCase(createNewOrder.rejected, (state) => {
        (state.isLoading = false),
          (state.approvalURL = null),
          (state.orderId = null);
      })
      .addCase(GetAllOrderByUserId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(GetAllOrderByUserId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload.data;
      })
      .addCase(GetAllOrderByUserId.rejected, (state) => {
        (state.isLoading = false), (state.orderList = []);
      })
      .addCase(GetTheOrderDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(GetTheOrderDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload.data;
      })
      .addCase(GetTheOrderDetails.rejected, (state) => {
        (state.isLoading = false), (state.orderDetails = null);
      });
  },
});

export const {resetOrderDetails} = shoppingOrderSlice.actions
export default shoppingOrderSlice.reducer;
