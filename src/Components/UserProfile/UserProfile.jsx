import React, { useState } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function UserProfile() {

    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [modalType, setModalType] = useState(null);
    const [search, setSearch] = useState("");
    const [loadingId, setLoadingId] = useState(null);

    async function getUserProfile() {

        let res = await axios.get(
            `https://route-posts.routemisr.com/users/${id}/profile`,
            {
                headers: {
                    Authorization:
                        `Bearer ${localStorage.getItem("userToken")}`,
                },
            }
        );

        console.log("USER PROFILE RESPONSE:", res.data);

        return res.data.data;
    }

    const {
        data,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["userProfile", id],
        queryFn: getUserProfile,
        enabled: !!id,
    });


    const user = data?.user;


    const isFollowing = data?.isFollowing || false;


    const currentUserId =
        localStorage.getItem("userId");

    

    async function handleFollow(userId, userName) {

        if (!userId) {
            toast.error("User ID not found");
            return;
        }

        try {

            setLoadingId(userId);

            console.log("FOLLOW USER ID:", userId);

            let res = await axios.put(
                `https://route-posts.routemisr.com/users/${userId}/follow`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }
            );

            console.log(
                "FOLLOW RESPONSE:",
                res.data
            );

            if (res.data?.success) {

                const following =
                    res.data?.data?.following;

                toast.success(
                    following
                        ? `You followed ${userName} 👤`
                        : `You unfollowed ${userName}`
                );

                // Reload profile
                queryClient.invalidateQueries({
                    queryKey: ["userProfile", id],
                });

                // Update following users if page exists
                queryClient.invalidateQueries({
                    queryKey: ["followingUsers"],
                });

                // Update notifications
                queryClient.invalidateQueries({
                    queryKey: ["notifications"],
                });
            }

        } catch (error) {

            console.log(
                "FOLLOW ERROR:",
                error.response?.data
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to follow user"
            );

        } finally {

            setLoadingId(null);

        }
    }

    const usersList =
        modalType === "followers"
            ? user?.followers || []
            : user?.following || [];

    const filteredUsers =
        usersList.filter((item) => {

            const name =
                item?.name?.toLowerCase() || "";

            const username =
                item?.username?.toLowerCase() || "";

            const searchValue =
                search.toLowerCase();

            return (
                name.includes(searchValue) ||
                username.includes(searchValue)
            );
        });

    if (isLoading) {

        return (
            <div className="flex justify-center items-center py-20">
                <span className="loader"></span>
            </div>
        );
    }


    if (isError) {

        console.log(
            "USER PROFILE ERROR:",
            error
        );

        return (
            <div className="text-center py-20">

                <p className="text-red-500 text-lg font-semibold">
                    Failed to load user profile
                </p>

            </div>
        );
    }


    if (!user) {

        return (
            <div className="text-center py-20">

                <p className="text-gray-500">
                    User not found
                </p>

            </div>
        );
    }

    return (

        <div className="max-w-3xl mx-auto mt-10 px-4">

            {/* ========================= */}
            {/* Profile Card */}
            {/* ========================= */}

            <div className="bg-white rounded-2xl shadow-lg p-8">

                {/* Photo */}

                <div className="flex justify-center">

                    <img
                        src={
                            user.photo ||
                            "https://via.placeholder.com/150"
                        }
                        alt={user.name}
                        className="
                            w-32
                            h-32
                            rounded-full
                            object-cover
                            border-4
                            border-blue-500
                        "
                    />

                </div>

                {/* Name */}

                <div className="text-center mt-5">

                    <h1 className="text-3xl font-bold text-gray-800">
                        {user.name}
                    </h1>

                    {user.username && (

                        <p className="text-gray-500 mt-1">
                            @{user.username}
                        </p>

                    )}

                </div>

                {/* ========================= */}
                {/* Followers / Following */}
                {/* ========================= */}

                <div className="flex justify-center gap-16 mt-8">

                    {/* Followers */}

                    <button
                        type="button"
                        onClick={() => {
                            setModalType("followers");
                            setSearch("");
                        }}
                        className="
                            text-center
                            cursor-pointer
                            hover:opacity-70
                            transition
                        "
                    >

                        <p className="text-2xl font-bold text-gray-800">

                            {user.followersCount ||
                                user.followers?.length ||
                                0}

                        </p>

                        <p className="text-gray-500">
                            Followers
                        </p>

                    </button>

                    {/* Following */}

                    <button
                        type="button"
                        onClick={() => {
                            setModalType("following");
                            setSearch("");
                        }}
                        className="
                            text-center
                            cursor-pointer
                            hover:opacity-70
                            transition
                        "
                    >

                        <p className="text-2xl font-bold text-gray-800">

                            {user.followingCount ||
                                user.following?.length ||
                                0}

                        </p>

                        <p className="text-gray-500">
                            Following
                        </p>

                    </button>

                </div>

                {/* ========================= */}
                {/* Follow Button */}
                {/* ========================= */}

                {user._id !== currentUserId && (

                    <div className="flex justify-center">

                        <button
                            type="button"
                            onClick={() =>
                                handleFollow(
                                    user._id,
                                    user.name
                                )
                            }
                            disabled={
                                loadingId === user._id
                            }
                            className={`
                                mt-6
                                px-10
                                py-3
                                rounded-lg
                                font-semibold
                                text-white
                                transition
                                cursor-pointer
                                disabled:opacity-50
                                disabled:cursor-not-allowed

                                ${isFollowing
                                    ? "bg-gray-600 hover:bg-gray-700"
                                    : "bg-blue-600 hover:bg-blue-700"
                                }
                            `}
                        >

                            {loadingId === user._id
                                ? "Loading..."
                                : isFollowing
                                    ? "Following"
                                    : "Follow"
                            }

                        </button>

                    </div>

                )}

            </div>

            {/* ========================= */}
            {/* Followers / Following Modal */}
            {/* ========================= */}

            {modalType && (

                <div
                    className="
                        fixed
                        inset-0
                        bg-black/50
                        flex
                        items-center
                        justify-center
                        z-50
                        p-4
                    "
                    onClick={() =>
                        setModalType(null)
                    }
                >

                    <div
                        className="
                            bg-white
                            w-full
                            max-w-2xl
                            rounded-2xl
                            shadow-2xl
                            overflow-hidden
                        "
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >

                        {/* Header */}

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                px-5
                                py-4
                                border-b
                            "
                        >

                            <h2 className="text-xl font-bold text-gray-800">

                                {modalType === "followers"
                                    ? "Followers"
                                    : "Following"}

                            </h2>

                            <button
                                type="button"
                                onClick={() =>
                                    setModalType(null)
                                }
                                className="
                                    text-3xl
                                    text-gray-700
                                    hover:text-black
                                    cursor-pointer
                                "
                            >
                                ×
                            </button>

                        </div>

                        {/* Search */}

                        <div className="p-4">

                            <input
                                type="text"
                                placeholder="Search"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                className="
                                    w-full
                                    bg-gray-100
                                    rounded-xl
                                    px-4
                                    py-3
                                    outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "
                            />

                        </div>

                        {/* Users */}

                        <div
                            className="
                                max-h-112.5
                                overflow-y-auto
                                px-4
                                pb-4
                            "
                        >

                            {filteredUsers.length === 0 ? (

                                <p className="text-center text-gray-500 py-8">

                                    No users found

                                </p>

                            ) : (

                                <div className="space-y-3">

                                    {filteredUsers.map((item) => {

                                        const userId =
                                            item?._id ||
                                            item?.id;

                                        const userName =
                                            item?.name ||
                                            "User";

                                        const photo =
                                            item?.photo ||
                                            "https://via.placeholder.com/50";

                                        return (

                                            <div
                                                key={userId}
                                                className="
                                                    flex
                                                    items-center
                                                    justify-between
                                                    p-3
                                                    rounded-xl
                                                    hover:bg-gray-50
                                                    transition
                                                "
                                            >

                                                {/* User */}

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-3
                                                        cursor-pointer
                                                    "
                                                    onClick={() => {

                                                        setModalType(null);

                                                        if (userId) {
                                                            navigate(
                                                                `/userProfile/${userId}`
                                                            );
                                                        }

                                                    }}
                                                >

                                                    <img
                                                        src={photo}
                                                        alt={userName}
                                                        className="
                                                            w-12
                                                            h-12
                                                            rounded-full
                                                            object-cover
                                                            border
                                                        "
                                                    />

                                                    <div>

                                                        <h3 className="font-bold text-gray-800">
                                                            {userName}
                                                        </h3>

                                                        {item?.username && (

                                                            <p className="text-sm text-gray-500">
                                                                @{item.username}
                                                            </p>

                                                        )}

                                                    </div>

                                                </div>

                                                {/* Follow */}

                                                {userId &&
                                                    userId !== currentUserId && (

                                                        <button
                                                            type="button"
                                                            disabled={
                                                                loadingId === userId
                                                            }
                                                            onClick={() =>
                                                                handleFollow(
                                                                    userId,
                                                                    userName
                                                                )
                                                            }
                                                            className="
                                                                bg-blue-600
                                                                hover:bg-blue-700
                                                                text-white
                                                                px-5
                                                                py-2
                                                                rounded-lg
                                                                font-medium
                                                                transition
                                                                disabled:opacity-50
                                                            "
                                                        >

                                                            {loadingId === userId
                                                                ? "Loading..."
                                                                : "Follow"
                                                            }

                                                        </button>

                                                    )}

                                            </div>

                                        );

                                    })}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}