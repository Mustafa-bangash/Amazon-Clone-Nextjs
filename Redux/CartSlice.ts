import AddtoCart from "@/components/AddtoCart";
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "./index";
interface CartState{
    cart:any,
}
const initialState:CartState={
    cart:[]
}

 const CartSlice = createSlice({
    name : "cart",
    initialState,
    reducers:{
    addtoCart:(state, action)=>{
        // state.cart.push(action.payload);
       const isPresent = state.cart.find((item:any)=>{
             return item.id === action.payload.id;
        })
        if(isPresent){
            state.cart = state.cart.map((item:any)=>{
                return item.id === action.payload.id ? {...item, quantity:item.quantity+1} : item;
            })
        }
        else{
            state.cart.push({...action.payload, quantity:1})
        }

    },
    removeFromCart:(state, action)=>{
        state.cart = state.cart.filter((val:any)=>{
          return val.id != action.payload
        })

    },
    incrementQuantity:(state, action)=>{
        state.cart = state.cart.map((item:any)=>{
            return item.id === action.payload.id ? {...item, quantity:item.quantity+1} : item;
        })
    },
    decrementQuantity:(state, action)=>{
        state.cart = state.cart.map((item:any)=>{
           return item.id === action.payload.id ? {...item, quantity:item.quantity-1} : item;
        })
        
    },
    clearAllCart:(state)=>{
        state.cart = [];
    }
    
    }
}) 

export const {addtoCart, removeFromCart, incrementQuantity, decrementQuantity, clearAllCart} = CartSlice.actions;
export const getCart = (state:RootState) => state.cart.cart;
export default CartSlice.reducer;