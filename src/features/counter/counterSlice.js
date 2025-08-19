import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        likes: 1,
        dislikes: 0
    },
    reducers: {
        likesCount: state => {
            state.likes += 1;
        },
        dislikesCount: state => {
            state.dislikes += 1;
        },
        resetCount: state => {
            state.likes = 0;
            state.dislikes = 0;
        }
    }
})

export const { likesCount, dislikesCount, resetCount } = counterSlice.actions;
export default counterSlice.reducer;