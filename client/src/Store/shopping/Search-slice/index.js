import { createSlice } from "@reduxjs/toolkit" 
import { createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"


const initialState = {
    isLoading: false,
    searchResults: [],

}


export const toGetTheSearchResult = createAsyncThunk('/search/toGetTheSearchResult',
    async (keyword) => {
        const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/shopping/search/${keyword}`)
        return result.data
    }

)



const searchSlice = createSlice({
    name: 'searchSlice',
    initialState,
    reducers:{
        resetSearchResults: (state) => {
            state.searchResults = []
        }
    },
    extraReducers:(builder) => {
        builder.addCase(toGetTheSearchResult.pending,(state)=>{
            state.isLoading = true
        })
        .addCase(toGetTheSearchResult.fulfilled,(state,action)=>{
            state.isLoading = false,
            state.searchResults = action.payload.data
        })
        .addCase(toGetTheSearchResult.rejected,(state)=>{
            state.isLoading = false
            state.searchResults = []
        })
    }

})



export const {resetSearchResults} = searchSlice.actions 
export default searchSlice.reducer