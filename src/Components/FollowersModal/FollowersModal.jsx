import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function FollowersModal({ type, users = [] }) {
    const [isOpen, setIsOpen] = useState(false);
    const [usersData, setUsersData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [loadingId, setLoadingId] = useState(null);

    const navigate = useNavigate();

    async function getUserProfile(userId) {
        try {
            let res = await axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "userToken"
                    )}`,
                },
            }
            );

            return res.data?.data?.user;
        } catch (error) {
            console.log(
                "GET USER PROFILE ERROR:",
                error.response?.data
            );

            return null;
        }
    }

    useEffect(() => {
        async function loadUsers() {
            if (!isOpen || !users?.length) {
                return;
            }

            setLoading(true);

            try {
                const result = await Promise.all(
                    users.map(async (user) => {

                        // لو الـ API رجع ID فقط
                        if (typeof user === "string") {
                            return await getUserProfile(user);
                        }

                        // لو رجع object
                        if (user?._id) {

                            // لو البيانات كاملة
                            if (user.name) {
                                return user;
                            }

                            // لو محتاجين profile كامل
                            return await getUserProfile(user._id);
                        }

                        // لو فيه id بدل _id
                        if (user?.id) {
                            return await getUserProfile(user.id);
                        }

                        return null;
                    })
                );

                setUsersData(result.filter(Boolean));

            } catch (error) {
                console.log("LOAD USERS ERROR:", error);
            } finally {
                setLoading(false);
            }
        }

        loadUsers();
    }, [isOpen, users]);


    async function handleFollow(userId, userName) {

        if (!userId) {
            toast.error("User ID not found");
            return;
        }

        try {

            setLoadingId(userId);

            const res = await axios.put(`https://route-posts.routemisr.com/users/${userId}/follow`, {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "userToken"
                        )}`,
                    },
                }
            );

            console.log("FOLLOW RESPONSE:", res.data);

            if (res.data?.success) {

                const isFollowing =
                    res.data?.data?.following;

                setUsersData((prev) =>
                    prev.map((user) =>
                        user._id === userId
                            ? {
                                ...user,
                                isFollowing,
                            }
                            : user
                    )
                );

                toast.success(
                    isFollowing
                        ? `You followed ${userName} 👤`
                        : `You unfollowed ${userName}`
                );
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


    const filteredUsers = usersData.filter((user) => {

        const name =
            user?.name?.toLowerCase() || "";

        const username =
            user?.username?.toLowerCase() || "";

        const searchValue =
            search.toLowerCase();

        return (
            name.includes(searchValue) ||
            username.includes(searchValue)
        );
    });



    function openModal() {
        setSearch("");
        setIsOpen(true);
    }


    function closeModal() {
        setIsOpen(false);
    }

    return (
        <>
            <button
                type="button"
                onClick={openModal}
                className="text-gray-500 hover:text-blue-600 font-medium cursor-pointer transition"
            >
                {type === "followers"
                    ? "Followers"
                    : "Following"}
            </button>



            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
                    onClick={closeModal}
                >
                    <div
                        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-6 py-4 border-b">

                            <h2 className="text-2xl font-bold text-gray-800">
                                {type === "followers"
                                    ? "Followers"
                                    : "Following"}
                            </h2>

                            <button
                                type="button"
                                onClick={closeModal}
                                className="text-2xl text-gray-500 hover:text-gray-800 cursor-pointer"
                            >
                                ×
                            </button>

                        </div>
                        <div className="p-4">

                            <input
                                type="text"
                                placeholder="Search"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <div className="max-h-100 overflow-y-auto px-4 pb-4">


                            {loading && (
                                <div className="flex justify-center py-1">
                                    <span className="loader"></span>
                                </div>
                            )}

                            {!loading &&
                                filteredUsers.length === 0 && (
                                    <p className="text-center text-gray-500 py-8">
                                        No users found
                                    </p>
                                )}

                            {!loading &&
                                filteredUsers.map((user) => {

                                    const userId =
                                        user?._id || user?.id;

                                    const userName =
                                        user?.name ||
                                        user?.username ||
                                        "User";

                                    const photo =
                                        user?.photo;

                                    const isFollowing =
                                        user?.isFollowing ?? false;

                                    return (

                                        <div
                                            key={userId}
                                            className="flex items-center justify-between gap-4 p-3 rounded-xl hover:bg-gray-50 transition"
                                        >


                                            <div
                                                className="flex items-center gap-3 cursor-pointer"
                                                onClick={() => {
                                                    closeModal();

                                                    navigate(
                                                        `/userProfile/${userId}`
                                                    );
                                                }}
                                            >

                                                {photo ? (

                                                    <img
                                                        src={photo}
                                                        alt={userName}
                                                        className="w-14 h-14 rounded-full object-cover border border-gray-200"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display =
                                                                "none";
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xl">
                                                        {userName
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>
                                                )}
                                                
                                                <div>

                                                    <p className="font-bold text-gray-800">
                                                        {userName}
                                                    </p>

                                                    {user?.username && (
                                                        <p className="text-sm text-gray-500">
                                                            @{user.username}
                                                        </p>
                                                    )}

                                                </div>

                                            </div>
                                            <button
                                                type="button"
                                                disabled={
                                                    loadingId === userId
                                                }
                                                onClick={() => handleFollow(userId, userName)
                                                }
                                                className={`px-5 py-2 rounded-lg font-medium transition cursor-pointer disabled:opacity-50 ${isFollowing
                                                    ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                                    }`}
                                            >
                                                {loadingId === userId
                                                    ? "Loading..."
                                                    : type ===
                                                        "following"
                                                        ? "Following"
                                                        : isFollowing
                                                            ? "Following"
                                                            : "Follow"}
                                            </button>
                                        </div>
                                    );
                                })}

                        </div>

                    </div>

                </div>
            )}
        </>
    );
}