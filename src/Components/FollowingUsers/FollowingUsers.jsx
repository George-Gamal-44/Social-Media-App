import React, { useState } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function FollowingUsers() {
    const queryClient = useQueryClient();

    const [loadingId, setLoadingId] = useState(null);

    async function getMyProfile() {
        let res = await axios.get("https://route-posts.routemisr.com/users/profile-data", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            },
        }
        );

        return res.data.data.user;
    }

    async function getFollowingUsers() {
        const myUser = await getMyProfile();
        const followingIds = myUser?.following || [];
        const users = await Promise.all(
            followingIds.map(async (userId) => {
                try {
                    let res = await axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`, {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem(
                                "userToken"
                            )}`,
                        },
                    }
                    );

                    console.log("USER PROFILE:", res.data);

                    return res.data.data.user;
                } catch (error) {
                    console.log(
                        "Failed to get user:",
                        userId,
                        error.response?.data
                    );

                    return null;
                }
            })
        );

        return users.filter(Boolean);
    }

    const { data: following = [], isLoading, isError, } = useQuery({
        queryKey: ["followingUsers"],
        queryFn: getFollowingUsers,
    });

    async function handleUnfollow(userId, userName) {
        try {
            setLoadingId(userId);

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
                toast.success(`Unfollowed ${userName} 👋`);

                // Update Following Users
                queryClient.invalidateQueries({
                    queryKey: ["followingUsers"],
                });

                // Update My Profile
                queryClient.invalidateQueries({
                    queryKey: ["userInfo"],
                });

                // Update Suggestions
                queryClient.invalidateQueries({
                    queryKey: ["followSuggestions"],
                });

                // Update Notifications
                queryClient.invalidateQueries({
                    queryKey: ["notifications"],
                });
            }
        } catch (error) {
            console.log(
                "UNFOLLOW ERROR:",
                error.response?.data
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to unfollow user"
            );
        } finally {
            setLoadingId(null);
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-10">
                <span className="loader"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center py-8">
                <p className="text-red-500">
                    Failed to load following users
                </p>
            </div>
        );
    }

    return (
        <div className="mt-10 max-w-3xl mx-auto">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                    People I Follow 👥
                </h2>

                <div className="w-20 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
            </div>

            {following.length === 0 ? (
                <p className="text-center text-gray-500">
                    You are not following anyone yet.
                </p>
            ) : (
                <div className="grid gap-4">

                    {following.map((user) => (
                        <div
                            key={user._id}
                            className="bg-white rounded-xl shadow-md p-4 flex items-center justify-between"
                        >

                            <div className="flex items-center gap-4">

                                <Link
                                    to={`/userProfile/${user._id}`}
                                >
                                    <img
                                        src={
                                            user?.photo ||
                                            "https://via.placeholder.com/50"
                                        }
                                        alt={user?.name || "User"}
                                        className="
                                            w-14 h-14
                                            rounded-full
                                            object-cover
                                            border-2
                                            border-gray-200
                                            cursor-pointer
                                            hover:opacity-80
                                            transition
                                        "
                                    />
                                </Link>

                                <div>

                                    <Link
                                        to={`/userProfile/${user._id}`}
                                        className="
                                            font-bold
                                            text-gray-800
                                            hover:text-blue-600
                                            transition
                                        "
                                    >
                                        {user?.name}
                                    </Link>

                                    {user?.username && (
                                        <p className="text-sm text-gray-500">
                                            @{user.username}
                                        </p>
                                    )}

                                </div>

                            </div>

                            <button
                                type="button"
                                disabled={loadingId === user._id}
                                onClick={() =>
                                    handleUnfollow(
                                        user._id,
                                        user.name
                                    )
                                }
                                className=" bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loadingId === user._id
                                    ? "Unfollowing..."
                                    : "Unfollow"}
                            </button>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}