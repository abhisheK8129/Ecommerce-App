import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    addressList: []
}


export const addTheAddress = createAsyncThunk('/addresses/addTheAddress',
    async(formData)=>{
        const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/shopping/address/add`,formData)
        return result?.data
    }
)

export const fetchTheAddress = createAsyncThunk('/addresses/fetchTheAddress',
    async(userId)=>{
        const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/shopping/address/get/${userId}`)
        return result?.data
    }
)

export const editTheAddress = createAsyncThunk('/addresses/editTheAddress',
    async({userId,addressId,formData})=>{
        const result = await axios.put(`${import.meta.env.VITE_API_URL}/api/shopping/address/update/${userId}/${addressId}`,formData)

        return result?.data
    }
)

export const deleteTheAddress = createAsyncThunk('/addresses/deleteTheAddress',
    async({userId,addressId})=>{
    const result = await axios.delete(`${import.meta.env.VITE_API_URL}/api/shopping/address/delete/${userId}/${addressId}`)

        return result?.data
    }
)

const theAddressSlice = createSlice({
    name: 'addressSlice',
    initialState,
    reducers:{},
    extraReducers:(builder) =>{
        builder
        .addCase(addTheAddress.pending,(state)=>{
            state.isLoading  = true
        })
        .addCase(addTheAddress.fulfilled,(state)=>{
            state.isLoading = false
        })
        .addCase(addTheAddress.rejected,(state)=>{
            state.isLoading = false
        })
        .addCase(fetchTheAddress.pending,(state)=>{
            state.isLoading  = true
        })
        .addCase(fetchTheAddress.fulfilled,(state,action)=>{
            state.isLoading = false
            state.addressList = action.payload.data
        })
        .addCase(fetchTheAddress.rejected,(state)=>{
            state.isLoading = false,
            state.addressList = []
        })

    }
})

export default theAddressSlice.reducer