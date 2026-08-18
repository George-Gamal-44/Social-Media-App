import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function FollowUser({ userId, isFollowing = false }) {
    const [following, setFollowing] = useState(isFollowing);
    const [loading, setLoading] = useState(false);

    const queryClient = useQueryClient();

    async function handleFollow() {
        if (!userId) {
            toast.error("User ID not found");
            return;
        }

        try {
            setLoading(true);

            let res = await axios.put(`https://route-posts.routemisr.com/users/${userId}/follow`, {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "userToken"
                        )}`,
                    },
                }
            );


            if (res.data.success) {
                const newFollowing =
                    res.data.data?.following ??
                    res.data.data?.isFollowing ??
                    !following;

                setFollowing(newFollowing);

                toast.success(
                    newFollowing
                        ? "Followed successfully 👤"
                        : "Unfollowed successfully"
                );

                // تحديث Follow Suggestions
                queryClient.invalidateQueries({
                    queryKey: ["followSuggestions"],
                });

                // تحديث Profile
                queryClient.invalidateQueries({
                    queryKey: ["userInfo"],
                });

                // تحديث Notifications
                queryClient.invalidateQueries({
                    queryKey: ["notifications"],
                });
            }
        } catch (err) {
            console.log(
                "Follow Error:",
                err.response?.data
            );

            toast.error(
                err.response?.data?.message ||
                "Failed to follow user"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            onClick={handleFollow}
            disabled={loading}
            className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${following
                ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
        >
            {loading
                ? "Loading..."
                : following
                    ? "Following ✓"
                    : "Follow +"}
        </button>
    );
}