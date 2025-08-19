import { configureStore } from '@reduxjs/toolkit'
import likesDislikesReducer from '../features/counter/counterSlice';

const store = configureStore({
    reducer: {
        likesDislikes: likesDislikesReducer,
    }
})

export default store;