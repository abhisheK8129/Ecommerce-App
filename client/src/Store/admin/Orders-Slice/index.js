import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  orderList: [],
  orderDetails: null,
};

export const getAllTheOrdersForAdmin = createAsyncThunk(
  "/orders/getAllTheOrders",
  async () => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/admin/orders/get`
    );
    return result.data;
  }
);

export const getTheOrderDetailsForAdmin = createAsyncThunk(
  "/orders/getTheOrderDetailsForAdmin",
  async (id) => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/admin/orders/details/${id}`
    );
    return result.data;
  }
);

export const updateOrder = createAsyncThunk(
  "/orders/updateOrder",
  async ({ id, orderStatus }) => {
    const result = await axios.put(
      `${import.meta.env.VITE_API_URL}/api/admin/orders/update/${id}`,
      {
        orderStatus,
      }
    );
    return result.data;
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrderSlice",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllTheOrdersForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllTheOrdersForAdmin.fulfilled, (state, action) => {
        (state.isLoading = false), (state.orderList = action.payload.data);
      })
      .addCase(getAllTheOrdersForAdmin.rejected, (state) => {
        (state.isLoading = false), (state.orderList = []);
      })
      .addCase(getTheOrderDetailsForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTheOrderDetailsForAdmin.fulfilled, (state, action) => {
        (state.isLoading = false), (state.orderDetails = action.payload.data);
      })
      .addCase(getTheOrderDetailsForAdmin.rejected, (state) => {
        (state.isLoading = false), (state.orderDetails = null);
      });
  },
});

export const { resetOrderDetails } = adminOrderSlice.actions;
export default adminOrderSlice.reducer;
