import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    cartItems: [],
};
const cardSlice = createSlice({
    name: "cart", // Store-da 'cart' deb ulanishi kerak
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existing = state.cartItems.find((i) => i.id === action.payload.id);
            if (existing) {
                existing.count += 1;
            }
            else {
                state.cartItems.push({ ...action.payload, count: 1 });
            }
        },
        increment: (state, action) => {
            const item = state.cartItems.find((i) => i.id === action.payload);
            if (item)
                item.count += 1;
        },
        decrement: (state, action) => {
            const item = state.cartItems.find((i) => i.id === action.payload);
            if (item && item.count > 1)
                item.count -= 1;
        },
        removeItem: (state, action) => {
            state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);
        },
    },
});
export const { addToCart, increment, decrement, removeItem } = cardSlice.actions;
export default cardSlice.reducer;
