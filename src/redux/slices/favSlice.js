import { createSlice } from "@reduxjs/toolkit";
const favSlice = createSlice({
    name: "fav",
    initialState: {
        fav: [],
        loading: false
    },
    reducers: {
        addToFav: (state, action) => {
            console.log(action);
            let index = state.fav.findIndex((item) => item.id == action.payload.id);
            console.log(index)
            if (index == -1) {

                state.fav.push(action.payload);
            }
            else {
                alert("there is exits");
            }
        },
        removeFromFav: (state, { payload }) => {

            state.fav = state.fav.filter((item) => item.id != payload);
        }
    }
})


export const { addToFav, removeFromFav } = favSlice.actions;
export default favSlice.reducer;