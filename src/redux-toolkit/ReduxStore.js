import { configureStore } from "@reduxjs/toolkit";


import AuthSlice from "./Reducers/AuthSlice";
export const Store = configureStore({
    reducer:{
        auth:AuthSlice
    }
})

