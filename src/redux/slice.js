import { createSlice } from "@reduxjs/toolkit"

const initialState={
    item:localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
}
const addtocart=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addItem:(state,action)=>{
            console.log(action)
            state.item.push(action.payload)
            localStorage.setItem('cart' ,JSON.stringify(state.item))
        },
         removeItem:(state,action)=>{
            const cartdata=state.item.filter(item=>item.id!=action.payload.id)
            state.item=cartdata;
            localStorage.setItem('cart',JSON.stringify(cartdata))
        },
         allclearItem:(state)=>{
            state.item=[];
        }
    }
})
export const {addItem,removeItem,allclearItem}=addtocart.actions;
export default addtocart.reducer;