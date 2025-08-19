import { useContext } from "react";
import Mycontext from "../context/MyContext";
import { useDispatch, useSelector } from "react-redux";
import { likesCount, dislikesCount, resetCount } from "../features/counter/counterSlice";

const LikesDislikes = () => {
    const { likes, dislikes } = useSelector((state) => state.likesDislikes);
    const dispatch = useDispatch()



    // Handlers for likes, dislikes, and reset actions
    // const handleLikes = () => {
    //     dispatch({ type: "LIKE" });
    // }
    // const handleDisLikes = () => {
    //     dispatch({ type: "DISLIKE" });
    // }
    // const handleReset = () => {
    //     dispatch({ type: "RESET" });
    // }
    return (
        <div className="h-screen flex items-center justify-center">
            <div className="p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold text-center">Likes and Dislikes</h2>
                <div className="mt-4 ">
                    <p>Likes: <span className="text-green-600 font-bold">{likes}</span></p>
                    <p>Dislikes: <span className="text-red-600 font-bold">{dislikes}</span></p>
                </div>
                <div className="flex justify-around gap-2 mt-4">
                    <button onClick={() => dispatch(likesCount())} className="py-1 px-5 rounded bg-green-600 text-white outline-none">Likes</button>
                    <button onClick={() => dispatch(dislikesCount())} className="py-1 px-5 rounded bg-red-600 text-white outline-none">Dislikes</button>
                    <button onClick={() => dispatch(resetCount())} className="py-1 px-5 rounded bg-gray-600 text-white outline-none">Reset</button>
                </div>
            </div>
        </div>
    )
}

export default LikesDislikes;