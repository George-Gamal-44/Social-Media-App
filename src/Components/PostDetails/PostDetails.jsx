import React from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Comment from "../Comment/Comment";
import LikePost from "../LikePost/LikePost";
import BookmarkPost from "../BookmarkPost/BookmarkPost";
import SharePost from "../SharePost/SharePost";

export default function PostDetails() {
    let { id } = useParams();

    async function getSinglePost() {
        return await axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(
                    "userToken"
                )}`,
            },
        }
        );
    }

    async function getPostComments() {
        return await axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(
                    "userToken"
                )}`,
            },
        }
        );
    }

    let { data, isLoading, isError, error } = useQuery({
        queryKey: ["singlePost", id],
        queryFn: getSinglePost,
        select: (res) => res.data.data.post,
    });

    let { data: comments, isLoading: commentsLoading } = useQuery({
        queryKey: ["postComments", id],
        queryFn: getPostComments,
        select: (res) => res.data.data.comments,
    });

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

    let { data: userInfo } = useQuery({
        queryKey: ["userInfo"],
        queryFn: getUserInfo,
        select: (res) => res.data.data.user,
    });

    if (isLoading || commentsLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <span className="loader"></span>
            </div>
        );
    }

    if (isError) {
        return <h2>{error.message}</h2>;
    }

    return (
        <div className="w-full md:w-[60%] lg:w-[50%] mx-auto bg-slate-400 rounded-lg shadow-md my-6 p-4">

            <div className="flex items-center gap-3 mb-4">
                <img
                    src={data?.user?.photo}
                    alt={data?.user?.name}
                    className="w-12 h-12 rounded-full"
                />

                <div>
                    <h2 className="font-bold">
                        {data?.user?.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                        {data?.createdAt}
                    </p>
                </div>
            </div>

            {data?.body && (
                <p className="mb-4">
                    {data.body}
                </p>
            )}

            {data?.image && (
                <img
                    src={data.image}
                    alt="Post"
                    className="w-full rounded-lg"
                />
            )}

            {/* Like */}
            <div className="flex items-center gap-3">

                <LikePost
                    postId={data?._id}
                    liked={data?.liked}
                    likesCount={data?.likesCount}
                />

                {/* Bookmark */}
                <BookmarkPost
                    postId={data?._id}
                    bookmarked={data?.bookmarked}
                    bookmarksCount={data?.bookmarksCount}
                />
                <SharePost
                    postId={data?._id}
                    userName={data?.user?.name}
                />
            </div>
            {/* Comments Count */}
            <h2 className="font-bold text-xl mt-5 mb-3">
                Comments ({data?.commentsCount})
            </h2>

            {/* Comments */}
            {comments?.map((ele) => (
                <Comment
                    key={ele._id}
                    comment={ele}
                    postId={id}
                    currentUserId={userInfo?._id}
                />
            ))}
        </div>
    );
}