import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
const getInitialUser = () => {
    const userCookie = Cookies.get("user");
    if (!userCookie || userCookie === "undefined") {
        return null;
    }
    try {
        return JSON.parse(userCookie);
    }
    catch (error) {
        return null;
    }
};
const initialState = {
    user: getInitialUser(),
};
export const userSlice = createSlice({
    name: "user-slice",
    initialState,
    reducers: {
        getUser(state, action) {
            state.user = action.payload;
            if (action.payload) {
                Cookies.set("user", JSON.stringify(action.payload), { expires: 7 });
            }
            else {
                Cookies.remove("user");
            }
        },
    },
});
export const { getUser } = userSlice.actions;
export default userSlice.reducer;
