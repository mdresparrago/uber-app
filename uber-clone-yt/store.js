import { configureStore } from "@reduxjs/toolkit"; //allows the setup of the data layer
import navReducer from "./slices/navSlice"

export const store = configureStore({
    reducer: {
        nav: navReducer
    }
})