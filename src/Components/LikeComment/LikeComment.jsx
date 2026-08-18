import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function LikeComment({ comment, postId }) {

    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);

    const userId = localStorage.getItem("userToken");

    function checkLiked(commentData) {

        if (!commentData?.likes || !userId) {
            return false;
        }

        return commentData.likes.some((like) => {

            // لو الـAPI بيرجع ID مباشرة
            if (typeof like === "string") {
                return like === userId;
            }

            // لو الـAPI بيرجع object
            return like?._id === userId;

        });
    }
    const [liked, setLiked] = useState(
        checkLiked(comment)
    );

    const [likesCount, setLikesCount] = useState(
        comment?.likesCount ??
        comment?.likes?.length ??
        0
    );

    useEffect(() => {

        setLiked(
            checkLiked(comment)
        );

        setLikesCount(
            comment?.likesCount ??
            comment?.likes?.length ??
            0
        );

    }, [comment, userId]);

    async function handleLikeComment() {

        const actualPostId =
            postId || comment?.post;

        const commentId =
            comment?._id;

        if (!actualPostId) {

            toast.error("Post ID not found");

            return;
        }


        if (!commentId) {

            toast.error("Comment ID not found");

            return;
        }


        try {

            setLoading(true);


            const res = await axios.put(`https://route-posts.routemisr.com/posts/comments/like?postId=${actualPostId}&commentId=${commentId}`, {},

                {
                    headers: {
                        Authorization:
                            `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }

            );




            if (res.data?.success) {

                const newLiked =
                    res.data.data.liked;

                const newLikesCount =
                    res.data.data.likesCount;

                setLiked(newLiked);

                setLikesCount(
                    newLikesCount
                );

                toast.success(
                    newLiked
                        ? "Comment liked ❤️"
                        : "Comment unliked 🤍"
                );

                queryClient.refetchQueries({
                    queryKey: ["getAllPosts"],
                });


                queryClient.refetchQueries({
                    queryKey: ["singlePost", actualPostId],
                });

                queryClient.refetchQueries({
                    queryKey: ["postComments", actualPostId],
                });


                console.log(
                    "Home + PostDetails + Comments updated ✅"
                );

            }

        } catch (error) {

            console.log(
                "LIKE COMMENT ERROR:",
                error.response?.data
            );


            toast.error(
                error.response?.data?.message ||
                "Failed to like comment"
            );

        } finally {

            setLoading(false);

        }
    }


    return (

        <button

            type="button"

            onClick={handleLikeComment}

            disabled={loading}

            className={`
                flex
                items-center
                gap-2
                px-3
                py-1.5
                rounded-lg
                transition-all
                cursor-pointer
                disabled:opacity-50
                disabled:cursor-not-allowed

                ${liked
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500"
                }
            `}

        >

            <span className="text-lg">

                {liked
                    ? "❤️"
                    : "🤍"
                }

            </span>


            <span className="text-sm font-medium">

                {likesCount}

            </span>

        </button>

    );
}