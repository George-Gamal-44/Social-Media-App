import React from "react";
import UpdateComment from "../UpdateComment/UpdateComment";
import DeleteComment from "../DeleteComment/DeleteComment";
import LikeComment from "../LikeComment/LikeComment";

export default function Comment({ comment, postId, currentUserId }) {
    if (!comment) return null;

    let isMyComment = comment.commentCreator?._id === currentUserId;

    return (
        <div className="mt-3 border-t pt-3">

            <div className="flex items-start gap-2">

                <img
                    src={comment.commentCreator?.photo}
                    alt={comment.commentCreator?.name}
                    className="w-8 h-8 rounded-full"
                />

                <div className="flex-1">

                    {/* User Name */}
                    <h4 className="font-semibold text-sm">
                        {comment.commentCreator?.name}
                    </h4>

                    {/* Date */}
                    <span className="text-xs text-gray-500">
                        {new Date(
                            comment.createdAt
                        ).toLocaleString()}
                    </span>

                    {/* Comment */}
                    <p className="p-2 text-gray-600">
                        {comment.content}
                    </p>

                    {/* <LikeComment
                        comment={comment}
                        postId={postId}
                    /> */}

                    {/* Update + Delete */}
                    {isMyComment && (
                        <div className="flex gap-2 mt-2">

                            <UpdateComment
                                postId={postId}
                                commentId={comment._id}
                            />

                            <DeleteComment
                                postId={postId}
                                commentId={comment._id}
                            />

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}