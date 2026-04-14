import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "./Slice/Slice"


export const store = configureStore({
    reducer: {
        department: departmentReducer,
    }
});

