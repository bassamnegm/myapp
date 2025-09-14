import { configureStore } from "@reduxjs/toolkit";

import favReducer from './slices/favSlice';
import moiveReducer from './slices/moiveSlice'
// create my store
export const myStore = configureStore({
    reducer: {
        favReducer,
        moiveReducer
    }
});