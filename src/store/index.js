import { configureStore } from "@reduxjs/toolkit";
import cartListReducer from "../features/cartlist.slice"
export const store = configureStore({

    reducer:{
       cartList: cartListReducer 
    }
})