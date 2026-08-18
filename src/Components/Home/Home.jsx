import React, { useEffect, useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Comment from "../Comment/Comment";
import { Link } from "react-router-dom";
import ModalCreateComment from "../ModalCreateComment/ModalCreateComment";
import CreatePost from "../CreatePost/CreatePost";
import LikePost from "../LikePost/LikePost";
import BookmarkPost from "../BookmarkPost/BookmarkPost";
import SharePost from "../SharePost/SharePost";

export default function Home() {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {

        function handleScroll() {

            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }

        }

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    function scrollToTop() {

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    }

    async function getAllPosts() {

        return await axios.get("https://route-posts.routemisr.com/posts?limit=50", {
            headers: {
                token: localStorage.getItem("userToken"),
            },
        }
        );

    }


    const { data, isLoading, isError, error } = useQuery({

        queryKey: ["getAllPosts"],

        queryFn: getAllPosts,

        select: (res) =>
            res.data.data.posts,

    });
    async function getUserInfo() {
        return await axios.get("https://route-posts.routemisr.com/users/profile-data", {
            headers: {
                token: localStorage.getItem("userToken"),
            },
        }
        );

    }


    const { data: userInfo, } = useQuery({
        queryKey: ["userInfo"],
        queryFn: getUserInfo,
        select: (res) =>
            res.data.data.user,
    });

    if (isLoading) {

        return (
            <div className="flex justify-center items-center h-screen">
                <span className="loader"></span>
            </div>
        );
    }

    if (isError) {

        return (
            <h2 className="text-center text-red-500">
                {error.message}
            </h2>
        );
    }
    return (

        <div className="bg-white py-5 min-h-screen">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-slate-800">
                    Posts
                </h2>
                <div className="w-30 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
            </div>
            <div
                className=" w-full md:w-[60%] lg:w-[50%] mx-auto bg-slate-400 rounded-lg shadow-md my-6 p-4"
            >
                <CreatePost />
            </div>

            {data?.map((post) => (

                <div
                    key={post._id}
                    className=" w-full md:w-[60%] lg:w-[50%] mx-auto bg-slate-400 rounded-lg shadow-md my-6 p-4"
                >

                    {post.isShare && post.sharedPost ? (

                        <>

                            <div className="flex items-center gap-3 mb-3">

                                {/* Sharer Profile */}

                                <Link
                                    to={`/userProfile/${post.user?._id}`}
                                    className=" flex items-center gap-3 w-fit"
                                >

                                    <img
                                        src={
                                            post.user?.photo ||
                                            "https://via.placeholder.com/50"
                                        }
                                        alt={
                                            post.user?.name ||
                                            "User"
                                        }
                                        className=" w-12 h-12 rounded-full object-cover "
                                    />

                                    <div>

                                        <h2 className=" font-bold hover:text-blue-600 transition">

                                            {post.user?.name}

                                        </h2>

                                        <p className="
                                            text-sm
                                            text-gray-500
                                        ">

                                            shared a post 🔄

                                        </p>

                                    </div>

                                </Link>

                            </div>

                            <Link
                                to={`/postDetails/${post.sharedPost._id}`}
                            >
                                <div className=" bg-white rounded-xl p-4">


                                    <div className=" flex items-center gap-3 mb-4 ">

                                        <img
                                            src={
                                                post.sharedPost?.user?.photo ||
                                                "https://via.placeholder.com/50"
                                            }
                                            alt={
                                                post.sharedPost?.user?.name ||
                                                "User"
                                            }
                                            className="
                                                w-10
                                                h-10
                                                rounded-full
                                                object-cover
                                            "
                                        />

                                        <div>

                                            <h3 className="font-bold">

                                                {
                                                    post.sharedPost?.user?.name ||
                                                    "User"
                                                }

                                            </h3>

                                            <p className="text-sm text-gray-500">

                                                {
                                                    post.sharedPost?.createdAt
                                                        ? new Date(
                                                            post.sharedPost.createdAt
                                                        ).toLocaleString()
                                                        : ""
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {post.sharedPost?.body && (

                                        <p className="mb-4 text-gray-800">

                                            {post.sharedPost.body}

                                        </p>

                                    )}



                                    {post.sharedPost?.image && (

                                        <img
                                            src={
                                                post.sharedPost.image
                                            }
                                            alt="Shared Post"
                                            className="
                                                w-full
                                                rounded-lg
                                                object-cover
                                            "
                                        />

                                    )}

                                </div>

                            </Link>

                        </>

                    ) : (

                        <div>

                            <Link
                                to={`/userProfile/${post.user?._id}`}
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    mb-4
                                    w-fit
                                "
                            >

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

                                    <h2 className="
                                        font-bold
                                        hover:text-blue-600
                                        transition
                                    ">

                                        {post.user?.name}

                                    </h2>

                                    <p className="
                                        text-sm
                                        text-gray-500
                                    ">

                                        {
                                            post.createdAt
                                                ? new Date(
                                                    post.createdAt
                                                ).toLocaleString()
                                                : ""
                                        }

                                    </p>

                                </div>

                            </Link>
                            <Link
                                to={`/postDetails/${post._id}`}
                            >

                                <div>


                                    {post.body && (

                                        <p className="mb-4">

                                            {post.body}

                                        </p>

                                    )}



                                    {post.image && (

                                        <img
                                            src={post.image}
                                            alt="Post"
                                            className="
                                                w-full
                                                rounded-lg
                                                object-cover
                                            "
                                        />

                                    )}

                                </div>

                            </Link>

                        </div>

                    )}
                    {post.topComment && (

                        <Comment
                            comment={post.topComment}
                            postId={post._id}
                            currentUserId={userInfo?._id}
                        />

                    )}

                    <ModalCreateComment
                        postId={post._id}
                    />


                    <div className="
                        flex
                        items-center
                        gap-8
                        mt-4
                    ">


                        <LikePost
                            postId={post._id}
                            likes={post.likes}
                            likesCount={post.likesCount}
                            currentUserId={userInfo?._id}
                        />



                        <BookmarkPost
                            postId={post._id}
                            bookmarked={post.bookmarked}
                            bookmarksCount={post.bookmarksCount}
                        />



                        <SharePost
                            postId={post._id}
                            userName={post.user?.name}
                        />

                    </div>

                </div>

            ))}


            {showScrollTop && (

                <button
                    type="button"
                    onClick={scrollToTop}
                    title="Go to top"
                    className="
                        fixed
                        bottom-6
                        left-6
                        z-50
                        w-12
                        h-12
                        rounded-full
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        text-2xl
                        font-bold
                        shadow-lg
                        flex
                        items-center
                        justify-center
                        cursor-pointer
                        transition-all
                        duration-300
                        hover:scale-110
                    "
                >
                    ↑
                </button>
            )}
        </div>
    );
}