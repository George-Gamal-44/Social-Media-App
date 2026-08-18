import React, { useState } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function FollowSuggestions() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const [followingUsers, setFollowingUsers] = useState({});
    const [search, setSearch] = useState("");

    async function getSuggestions() {
        let res = await axios.get("https://route-posts.routemisr.com/users/suggestions?limit=50", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(
                    "userToken"
                )}`,
            },
        }
        );


        return res;
    }

    const { data: suggestions = [], isLoading, isError, error, } = useQuery({
        queryKey: ["followSuggestions"],
        queryFn: getSuggestions,

        select: (res) => {
            const data = res.data?.data;

            if (Array.isArray(data)) {
                return data;
            }

            if (Array.isArray(data?.suggestions)) {
                return data.suggestions;
            }

            if (Array.isArray(data?.users)) {
                return data.users;
            }

            return [];
        },
    });
    const filteredUsers = suggestions.filter((user) => {
        const searchValue = search.toLowerCase().trim();

        if (!searchValue) {
            return true;
        }

        const name = user.name?.toLowerCase() || "";
        const username = user.username?.toLowerCase() || "";
        const email = user.email?.toLowerCase() || "";

        return (
            name.includes(searchValue) ||
            username.includes(searchValue) ||
            email.includes(searchValue)
        );
    });

    async function handleFollow(userId, userName) {
        if (!userId) {
            toast.error("User ID not found");
            return;
        }

        try {
            setFollowingUsers((prev) => ({
                ...prev,
                [userId]: {
                    ...prev[userId],
                    loading: true,
                },
            }));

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
                const isFollowing = res.data?.data?.following;

                setFollowingUsers((prev) => ({
                    ...prev,
                    [userId]: {
                        following: isFollowing,
                        loading: false,
                    },
                }));

                toast.success(
                    isFollowing
                        ? `You followed ${userName} 👤`
                        : `You unfollowed ${userName}`
                );

                // Update profile
                queryClient.invalidateQueries({
                    queryKey: ["userInfo"],
                });

                // Update following users
                queryClient.invalidateQueries({
                    queryKey: ["followingUsers"],
                });

                // Update notifications
                queryClient.invalidateQueries({
                    queryKey: ["notifications"],
                });

                // Update suggestions
                queryClient.invalidateQueries({
                    queryKey: ["followSuggestions"],
                });
            }
        } catch (error) {
            console.log(
                "FOLLOW ERROR:",
                error.response?.data
            );

            setFollowingUsers((prev) => ({
                ...prev,
                [userId]: {
                    ...prev[userId],
                    loading: false,
                },
            }));

            toast.error(
                error.response?.data?.message ||
                "Failed to follow user"
            );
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
        console.log("Suggestions Error:", error);

        return (
            <div className="text-center py-8">
                <p className="text-red-500">
                    Failed to load suggestions
                </p>
            </div>
        );
    }
    return (
        <div className="max-w-3xl mx-auto mt-8 px-4">

            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                    People You May Know 👥
                </h2>

                <div className="w-20 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
            </div>

            <div className="relative mb-6">

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className=" w-full px-5 py-3 pr-12 bg-gray-100 border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                />
                <span
                    className=" absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-x"
                >
                    🔍
                </span>

            </div>
            {search && (
                <p className="text-sm text-gray-500 mb-4">
                    {filteredUsers.length} user
                    {filteredUsers.length !== 1 ? "s" : ""} found
                </p>
            )}
            <div className="grid gap-4">

                {filteredUsers.map((user) => {

                    const isFollowing =
                        followingUsers[user._id]?.following ??
                        user.isFollowing ??
                        false;

                    const isLoadingUser =
                        followingUsers[user._id]?.loading ??
                        false;

                    return (
                        <div
                            key={user._id}
                            className="  bg-white  rounded-xl  shadow-md  p-4  flex  items-center  justify-between  hover:shadow-lg  transition"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src={
                                        user.photo ||
                                        "https://via.placeholder.com/50"
                                    }
                                    alt={user.name}
                                    onClick={() =>
                                        navigate(
                                            `/userProfile/${user._id}`
                                        )
                                    }
                                    className=" w-14 h-14 rounded-full object-cover border-2 border-gray-200 cursor-pointer hover:opacity-80 transition"
                                />
                                <div>

                                    <h3
                                        onClick={() =>
                                            navigate(
                                                `/userProfile/${user._id}`
                                            )
                                        }
                                        className=" font-bold text-gray-800 cursor-pointer hover:text-blue-600 transitio"
                                    >
                                        {user.name}
                                    </h3>
                                    {user.username && (
                                        <p className="text-sm text-gray-500">
                                            @{user.username}
                                        </p>
                                    )}
                                    {user.email && (
                                        <p className="text-xs text-gray-400">
                                            {user.email}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button
                                type="button"
                                disabled={isLoadingUser}
                                onClick={() =>
                                    handleFollow(
                                        user._id,
                                        user.name
                                    )
                                }
                                className={` px-4 py-2 rounded-lg font-medium transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                                    ${isFollowing
                                        ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                        : "bg-blue-600 hover:bg-blue-700 text-white"
                                    }
                                `}
                            >

                                {isLoadingUser
                                    ? "Loading..."
                                    : isFollowing
                                        ? "Following ✓"
                                        : "Follow"}

                            </button>

                        </div>
                    );
                })}
            </div>
            {filteredUsers.length === 0 && (
                <div className="text-center py-12">

                    <div className="text-5xl mb-3">
                        🔍
                    </div>

                    <h3 className="text-xl font-semibold text-gray-700">
                        No users found
                    </h3>

                    <p className="text-gray-500 mt-1">
                        Try searching with another name or username.
                    </p>

                </div>
            )}

        </div>
    );
}