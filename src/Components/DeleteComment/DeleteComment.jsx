import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function DeleteComment({ postId, commentId }) {
    const [loading, setLoading] = useState(false);

    let queryClient = useQueryClient();

    async function deleteComment() {
        try {
            setLoading(true);

            const res = await axios.delete(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "userToken"
                    )}`,
                },
            }
            );

            if (res.data.success) {
                toast.success(
                    "Comment deleted successfully 🗑️"
                );

                // تحديث Comments في PostDetails
                queryClient.invalidateQueries({
                    queryKey: ["postComments", postId],
                });


                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                // تحديث PostDetails وعدد الـ comments
                queryClient.invalidateQueries({
                    queryKey: ["singlePost", postId],
                });
            }
        } catch (err) {
            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Failed to delete comment"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            type="button"
            onClick={deleteComment}
            disabled={loading}
            className='cursor-pointer bg-sky-400 hover:bg-sky-600 text-white m-1.5 px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50'
        >
            {loading ? "Deleting..." : "Delete Comment"}
        </button>
    );
}