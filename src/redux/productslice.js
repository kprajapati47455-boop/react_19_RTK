import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

 export  const fetchproducts=createAsyncThunk('product',async () => {
    const resp= await fetch("https://dummyjson.com/products");
    const jsonReasp= await resp.json();
    return jsonReasp.products
    
})
    const initialState={
        items:[],
        state:'idle',
        error:null
    }
     const productsSlice=createSlice({
        name:'productsSlice',
        initialState,
        extraReducers:(builder)=>{
            builder.addCase(fetchproducts.fulfilled,(state,action)=>{
                state.status='succeeded',
                state.items=action.payload
            })
        }
     })
     export default productsSlice.reducer;