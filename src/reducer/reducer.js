const reducer = (state, action) => {
    switch (action.type) {
        case "LIKE":
            return {
                ...state,
                likes: state.likes += 1
            }
        case "DISLIKE":
            return {
                ...state,
                dislikes: state.dislikes += 1
            }
        case "RESET":
            return {
                ...state,
                likes: 0,
                dislikes: 0
            }

        default:
            return state;
    }
}
export default reducer;