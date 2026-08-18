import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function LikePost({ postId, likes = [], likesCount: initialLikesCount = 0, currentUserId, userId }) {
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);

    const [liked, setLiked] = useState(likes.includes(currentUserId));

    const [likesCount, setLikesCount] = useState(initialLikesCount);

    async function handleLike() {
        try {
            setLoading(true);

            let res = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/like`, {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }
            );

            if (res.data.success) {
                setLiked(res.data.data.liked);
                setLikesCount(res.data.data.likesCount);

                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                queryClient.invalidateQueries({
                    queryKey: ["singlePost", postId],
                });

                queryClient.invalidateQueries({
                    queryKey: ["userPosts", userId],
                });
            }
        } catch (err) {
            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            type="button"
            onClick={handleLike}
            disabled={loading}
            className="bg-white flex items-center gap-2 mt-6 px-4 py-2 rounded-lg hover:bg-gray-300 transition cursor-pointer disabled:opacity-50"
        >
            <span className="text-xl">
                {liked ? "❤️" : "👍"}
            </span>

            <span className="font-semibold">
                {likesCount}
            </span>
        </button>
    )
}