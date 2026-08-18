import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function BookmarkPost({ postId, bookmarked = false, bookmarksCount = 0 }) {
    const [isBookmarked, setIsBookmarked] = useState(bookmarked);
    const [count, setCount] = useState(bookmarksCount);
    const [loading, setLoading] = useState(false);

    const queryClient = useQueryClient();

    useEffect(() => {
        setIsBookmarked(bookmarked);
        setCount(bookmarksCount);
    }, [bookmarked, bookmarksCount]);

    async function handleBookmark() {
        if (!postId || postId.length !== 24) {
            toast.error("Invalid post ID");
            return;
        }

        try {
            setLoading(true);

            const res = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/bookmark`, {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "userToken"
                        )}`,
                    },
                }
            );


            if (res.data.success) {
                const bookmarkedNow = res.data.data.bookmarked;
                const newBookmarksCount =
                    res.data.data.bookmarksCount;

                // Update UI immediately
                setIsBookmarked(bookmarkedNow);
                setCount(newBookmarksCount);

                toast.success(bookmarkedNow ? "Post bookmarked 🔖" : "Post removed from bookmarks");

                // Refresh Home
                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                // Refresh PostDetails
                queryClient.invalidateQueries({
                    queryKey: ["singlePost", postId],
                });

                queryClient.invalidateQueries({
                    queryKey: ["userInfo"],
                });
            }
        } catch (err) {
            console.log("Bookmark Error:",
                err.response?.data || err.message);

            toast.error(err.response?.data?.message || "Failed to bookmark post");
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            type="button"
            onClick={handleBookmark}
            disabled={loading}
            className={`bg-white flex items-center gap-2 mt-6 px-4 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed


                ${isBookmarked
                    ? "bg-blue-50 border-blue-200 text-blue-600"
                    : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600"
                }
            `}
        >
            <span
                className={` text-lg transition-transform duration-200

                    ${isBookmarked
                        ? "scale-110"
                        : "group-hover:scale-110"
                    }
                `}
            >
                🔖
            </span>

            <span className="font-medium text-sm">
                {isBookmarked ? "Saved" : "Save"}
            </span>

            {count > 0 && (<span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full
                        ${isBookmarked
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-200 text-gray-500"
                    }
                    `}
            >
                {count}
            </span>
            )}
        </button>
    );
}