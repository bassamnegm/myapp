import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiAxios } from "../../axiosInstance";



export const getMoives = createAsyncThunk("moive/getMoives", async () => {
    let res = await apiAxios.get("https://api.themoviedb.org/3/movie/popular?api_key=7a1c19ea3c361a4d3cc53eb70ef8298c");

    return res.data.results
})
const moiveSlice = createSlice({
    name: "moive",
    initialState: {
        movies: [],
        loading: false,
    }
    , reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getMoives.pending, (state, action) => {
            console.log("pending");

        }).addCase(getMoives.fulfilled, (state, action) => {
            console.log("ok data done")
            state.movies = action.payload;
        }).addCase(getMoives.rejected, (state, action) => {
            console.log("error :(");
        })
    }
})

export default moiveSlice.reducer