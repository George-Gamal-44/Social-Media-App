import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import BookmarkPost from "../BookmarkPost/BookmarkPost";

export default function SavedPosts() {



    async function getSavedPosts() {

        let res = await axios.get("https://route-posts.routemisr.com/users/bookmarks", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(
                    "userToken"
                )}`,
            },
        }
        );


        return res;
    }

    let { data: posts = [], isLoading, isError, error, } = useQuery({

        queryKey: ["savedPosts"],

        queryFn: getSavedPosts,

        select: (res) =>
            res.data?.data?.bookmarks || [],

    });



    if (isLoading) {

        return (
            <div className="flex justify-center items-center py-10">
                <span className="loader"></span>
            </div>
        );

    }



    if (isError) {

        console.log("Saved Posts Error:", error);

        return (
            <p className="text-center text-red-500 py-10">
                Failed to load saved posts
            </p>
        );

    }


    return (

        <div className="mt-10 px-4">

            {/* Title */}

            <div className="text-center mb-6">

                <h2 className="text-3xl font-bold text-gray-800">
                    Saved Posts 🔖
                </h2>

                <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>

            </div>


            {/* Empty */}
            {posts.length === 0 && (

                <div className="text-center bg-white rounded-xl shadow p-8 max-w-2xl mx-auto">

                    <div className="text-5xl mb-3">
                        🔖
                    </div>

                    <p className="text-gray-500">
                        You haven't saved any posts yet.
                    </p>

                    <Link
                        to="/"
                        className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
                    >
                        Browse Posts
                    </Link>

                </div>

            )}
            {/* Saved Posts */}
            <div className="space-y-6">
                {posts.map((post) => (
                    <div
                        key={post._id}
                        className="
                            w-full
                            md:w-[60%]
                            lg:w-[50%]
                            mx-auto
                            bg-slate-400
                            rounded-lg
                            shadow-md
                            p-4
                        "
                    >

                        {/* Post */}

                        <Link to={`/postDetails/${post._id}`}>

                            <div>

                                {/* User */}

                                <div className="flex items-center gap-3 mb-4">

                                    <img
                                        src={
                                            post.user?.photo ||
                                            "https://via.placeholder.com/50"
                                        }
                                        alt={
                                            post.user?.name ||
                                            "User"
                                        }
                                        className="
                                            w-12
                                            h-12
                                            rounded-full
                                            object-cover
                                        "
                                    />

                                    <div>

                                        <h3 className="font-bold">
                                            {post.user?.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">

                                            {post.createdAt
                                                ? new Date(
                                                    post.createdAt
                                                ).toLocaleString()
                                                : ""}

                                        </p>

                                    </div>

                                </div>


                                {/* Body */}

                                {post.body && (

                                    <p className="mb-4">
                                        {post.body}
                                    </p>

                                )}


                                {/* Image */}

                                {post.image && (

                                    <img
                                        src={post.image}
                                        alt="Post"
                                        className="
                                            w-full
                                            object-cover
                                            rounded-lg
                                        "
                                    />

                                )}

                            </div>

                        </Link>
                        {/* Bookmark */}
                        <div
                            className="flex justify-end mt-4"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <BookmarkPost
                                postId={post._id}
                                bookmarked={true}
                                bookmarksCount={
                                    post.bookmarksCount || 0
                                }
                            />

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}