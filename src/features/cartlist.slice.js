import { createSlice } from "@reduxjs/toolkit";

const cartListSlice = createSlice({
    name: "cartList",

    initialState: {
        value: []
    },

    reducers: {

        addToCartAction: (state, action) => {
            state.value.push(action.payload);
        },


        removeFromCartAction: (state, action) => {
            state.value = state.value.filter(
                item => item.id !== action.payload
            );
        },


        increaseAction: (state, action) => {
            const product = state.value.find(
                item => item.id === action.payload
            );

            if (product) {
                product.quantity += 1;
            }
        },


        decreaseAction: (state, action) => {
            const product = state.value.find(
                item => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity -= 1;
            }
        },


        emptyCartAction: (state) => {
            state.value = [];
        },

    },
});


export const {
    emptyCartAction,
    decreaseAction,
    increaseAction,
    removeFromCartAction,
    addToCartAction
} = cartListSlice.actions;


export default cartListSlice.reducer;