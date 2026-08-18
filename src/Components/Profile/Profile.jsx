import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

import UserPosts from "../UserPosts/UserPosts";
import UploadUserProfile from "../UploadUserProfile/UploadUserProfile";
import ChangePassword from "../ChangePassword/ChangePassword";
import FollowersModal from "../FollowersModal/FollowersModal";

export default function Profile() {

    async function getUserInfo() {
        return await axios.get("https://route-posts.routemisr.com/users/profile-data", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(
                    "userToken"
                )}`,
            },
        }
        );
    }

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["userInfo"],
        queryFn: getUserInfo,
        select: (data) => {
            return data.data.data.user;
        },
    });


    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <span className="loader"></span>
            </div>
        );
    }

    if (isError) {
        console.log("PROFILE ERROR:", error);

        return (
            <div className="text-center py-20">
                <p className="text-red-500 font-semibold">
                    Failed to load profile
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="max-w-5xl mx-auto py-8 px-4">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Profile
                    </h1>

                    <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>

                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">


                    <div className="h-36 bg-blue-700"></div>


                    <div className="px-8 pb-8">


                        <img
                            src={
                                data?.photo ||
                                "https://via.placeholder.com/150"
                            }
                            alt={data?.name}
                            className="
                                w-32
                                h-32
                                rounded-full
                                border-4
                                border-white
                                object-cover
                                mx-auto
                                -mt-16
                                shadow-lg
                            "
                        />



                        <h2 className="text-3xl font-bold text-center mt-4">
                            {data?.name}
                        </h2>



                        <p className="text-center text-gray-500">
                            {data?.email}
                        </p>


                        <div className="flex justify-center gap-16 mt-8">


                            <div className="text-center">

                                <p className="text-3xl font-bold text-gray-800">
                                    {data?.followersCount || 0}
                                </p>

                                <FollowersModal
                                    type="followers"
                                    users={data?.followers || []}
                                />

                            </div>



                            <div className="text-center">

                                <p className="text-3xl font-bold text-gray-800">
                                    {data?.followingCount ||
                                        data?.following?.length ||
                                        0}
                                </p>

                                <FollowersModal
                                    type="following"
                                    users={data?.following || []}
                                />

                            </div>

                        </div>


                        <div className="grid md:grid-cols-2 gap-4 mt-8">


                            <div className="bg-gray-100 rounded-xl p-4">

                                <p className="text-sm text-gray-500">
                                    Email
                                </p>

                                <p className="font-semibold">
                                    {data?.email}
                                </p>

                            </div>



                            <div className="bg-gray-100 rounded-xl p-4">

                                <p className="text-sm text-gray-500">
                                    Gender
                                </p>

                                <p className="font-semibold">
                                    {data?.gender}
                                </p>

                            </div>



                            <div className="bg-gray-100 rounded-xl p-4 md:col-span-2">

                                <p className="text-sm text-gray-500">
                                    Date of Birth
                                </p>

                                <p className="font-semibold">

                                    {data?.dateOfBirth
                                        ? new Date(
                                            data.dateOfBirth
                                        ).toLocaleDateString()
                                        : "Not available"}

                                </p>

                            </div>

                        </div>

                        <div className="mt-6 flex justify-center">

                            <UploadUserProfile />

                        </div>



                        <div className="mt-4">

                            <ChangePassword />

                        </div>

                    </div>

                </div>


                <UserPosts userId={data?._id} />


            </div>
        </>
    );
}