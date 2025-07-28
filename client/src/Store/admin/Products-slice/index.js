import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  adminProductlist: [],
};

export const AddTheNewProduct = createAsyncThunk(
  "/products/addnewproduct",
  async (formData) => {
    const result = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/admin/products/add`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return result?.data;
  }
);

export const getTheProducts = createAsyncThunk(
  "/products/getTheProducts",
  async () => {
    const result = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/admin/products/get`
    );
    return result?.data;
  }
);

export const editTheProduct = createAsyncThunk(
  "/products/editproduct",
  async ({ id, formData }) => {
    const result = await axios.put(
      `${import.meta.env.VITE_API_URL}/api/admin/products/edit/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return result?.data;
  }
);

export const deleteTheProduct = createAsyncThunk(
  "/products/delete",
  async ( id ) => {
    const result = await axios.delete(`${import.meta.env.VITE_API_URL}/api/admin/products/delete/${id}`);
    return result?.data;
  }
);






const AdminProductSlice = createSlice({
  name: "adminProducts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTheProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTheProducts.fulfilled, (state, action) => {
        console.log(action.payload,"getTheProducts");
        (state.isLoading = false), 
        (state.adminProductlist = action.payload.data);
      })
      .addCase(getTheProducts.rejected, (state) => {
        state.isLoading = false;
        state.adminProductlist= [];
      }) 
      
  },
});

export default AdminProductSlice.reducer;
