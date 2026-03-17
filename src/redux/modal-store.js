import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    authorizationModalVisiblity: false,
    user: null,
    isAuthenticated: !!localStorage.getItem("token"),
};
export const modalSlice = createSlice({
    name: "modal-slice",
    initialState,
    reducers: {
        setAuhorizationModalVisiblty(state) {
            state.authorizationModalVisiblity = !state.authorizationModalVisiblity;
        },
        setUserData(state, action) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
        logout(state) {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
        },
    },
});
export const { setAuhorizationModalVisiblty, setUserData, logout } = modalSlice.actions;
export default modalSlice.reducer;
