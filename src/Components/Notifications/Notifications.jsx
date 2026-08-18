import React, { useEffect } from "react";
import axios from "axios";
import {
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

export default function Notifications() {

    const queryClient = useQueryClient();

    const token = localStorage.getItem("userToken");


    // Get Notifications

    async function getNotifications() {

        let res = await axios.get("https://route-posts.routemisr.com/notifications", {
            headers: {
                Authorization: `Bearer ${token}`,
            },

            params: {
                page: 1,
                limit: 10,
            },
        }
        );

        console.log(
            "Notifications Response:",
            res.data
        );

        return (
            res.data?.data?.notifications || []
        );
    }


    const { data: notifications = [], isLoading, isError, error } = useQuery({

        queryKey: ["notifications"],

        queryFn: getNotifications,

        refetchInterval: 1000,

        refetchOnWindowFocus: true,

    });


    // Mark All As Read

    async function markAllAsRead() {

        try {

            let res = await axios.patch("https://route-posts.routemisr.com/notifications/read-all", {},

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            console.log(
                "MARK ALL AS READ:",
                res.data
            );



            queryClient.invalidateQueries({
                queryKey: ["notifications"],
            });



            queryClient.invalidateQueries({
                queryKey: ["unreadNotifications"],
            });

            queryClient.invalidateQueries({
                queryKey: ["unreadCount"],
            });

        } catch (error) {

            console.log(
                "MARK ALL AS READ ERROR:",
                error.response?.data ||
                error.message
            );

        }

    }



    useEffect(() => {

        if (!isLoading && notifications.length > 0) {

            markAllAsRead();

        }

    }, [isLoading]);



    function getNotificationMessage(
        notification
    ) {

        const actorName =
            notification?.actor?.name ||
            "Someone";


        switch (notification?.type) {

            case "like_post":

                return (
                    <>
                        <span className="font-bold">
                            {actorName}
                        </span>{" "}
                        liked your post ❤️
                    </>
                );


            case "comment_post":

                return (
                    <>
                        <span className="font-bold text-gray-900">
                            {actorName}
                        </span>{" "}
                        commented on your post 💬
                    </>
                );


            case "follow_user":

                return (
                    <>
                        <span className="font-bold">
                            {actorName}
                        </span>{" "}
                        started following you 👤
                    </>
                );


            default:

                return (
                    <>
                        <span className="font-bold">
                            {actorName}
                        </span>{" "}
                        sent you a notification 🔔
                    </>
                );

        }

    }




    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <span className="loader"></span>
            </div>
        );
    }



    if (isError) {
        console.log(
            "NOTIFICATIONS ERROR:",
            error
        );
        return (
            <div className="text-center py-20">
                <h2 className="text-red-500 font-semibold">
                    Failed to load notifications
                </h2>
            </div>
        );
    }


    return (
        <div className="w-full md:w-[60%] lg:w-[50%] mx-auto py-6">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                    Notifications 🔔
                </h2>
                <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
            </div>
            {notifications.length === 0 && (
                <div className="text-center bg-white rounded-xl shadow p-8">
                    <div className="text-5xl mb-3">
                        🔔
                    </div>
                    <p className="text-gray-500">
                        No notifications yet.
                    </p>
                </div>
            )}

            <div className="space-y-4">

                {notifications.map(
                    (notification) => (

                        <div
                            key={notification._id}
                            className=" bg-white rounded-xl shadow-md p-4 flex items-center gap-4 hover:shadow-lg transitio"
                        >

                            {/* Actor Image */}

                            <img
                                src={notification?.actor?.photo || "https://via.placeholder.com/50"}

                                alt={notification?.actor?.name || "User"}

                                className=" w-12 h-12 rounded-full object-cover border border-gray-20"
                            />


                            {/* Content */}

                            <div className="flex-1">

                                <p className="text-gray-700">

                                    {getNotificationMessage(notification)}

                                </p>


                                <p className="text-sm text-gray-400 mt-1">

                                    {notification?.createdAt
                                        ? new Date(
                                            notification.createdAt
                                        ).toLocaleString()
                                        : ""}

                                </p>

                            </div>


                            {/* Notification Icon */}

                            <div className="text-2xl">

                                {notification.type ===
                                    "like_post"
                                    ? "❤️"
                                    : notification.type ===
                                        "comment_post"
                                        ? "💬"
                                        : notification.type ===
                                            "follow_user"
                                            ? "👤"
                                            : "🔔"}
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );

}