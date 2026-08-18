import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

export default function SharePost({ postId, userName }) {

    const { id } = useParams();

    const actualPostId = postId || id;

    const queryClient = useQueryClient();

    const [isOpen, setIsOpen] = useState(false);
    const [body, setBody] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleShare() {
        ;

        if (!actualPostId) {
            toast.error("Post ID not found");
            return;
        }

        try {

            setLoading(true);

            const shareBody =
                body.trim() ||
                `Sharing this great post @${userName}`;

            let res = await axios.post(`https://route-posts.routemisr.com/posts/${actualPostId}/share`, {
                body: shareBody,
            },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "userToken"
                        )}`,
                        "Content-Type": "application/json",
                    },
                }
            );


            if (res.data?.success) {

                toast.success("Post shared successfully 🔄");

                setBody("");
                setIsOpen(false);

                queryClient.invalidateQueries({
                    queryKey: ["userPosts"],
                });

                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                queryClient.invalidateQueries({
                    queryKey: ["singlePost"],
                });
            }

        } catch (error) {

            console.log(
                "SHARE ERROR:",
                error.response?.data || error.message
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to share post"
            );

        } finally {

            setLoading(false);

        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="
                    bg-white
                    flex
                    items-center
                    gap-2
                    mt-6
                    px-4
                    py-2.5
                    rounded-lg
                    hover:bg-gray-300
                    transition
                    cursor-pointer
                "
            >
                🔄
                <span>Share</span>
            </button>


            {isOpen && (

                <div
                    className="
                        fixed
                        inset-0
                        bg-black/50
                        flex
                        items-center
                        justify-center
                        px-4
                        z-50
                    "
                >

                    <div
                        className="
                            bg-white
                            w-full
                            max-w-md
                            rounded-xl
                            shadow-xl
                            p-6
                        "
                    >

                        <h2 className="text-xl font-bold mb-4">
                            Share Post 🔄
                        </h2>

                        <textarea
                            value={body}
                            onChange={(e) =>
                                setBody(e.target.value)
                            }
                            placeholder={`Write something about this post...`}
                            rows="4"
                            className="
                                w-full
                                border
                                border-gray-300
                                rounded-lg
                                p-3
                                outline-none
                                focus:border-blue-500
                                resize-none
                            "
                        />

                        <div className="flex justify-end gap-3 mt-4">

                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    setBody("");
                                }}
                                disabled={loading}
                                className="
                                    px-4
                                    py-2
                                    rounded-lg
                                    bg-gray-200
                                    hover:bg-gray-300
                                    transition
                                "
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleShare}
                                disabled={loading}
                                className="
                                    px-4
                                    py-2
                                    rounded-lg
                                    bg-blue-600
                                    text-white
                                    hover:bg-blue-700
                                    transition
                                    disabled:opacity-50
                                "
                            >
                                {loading
                                    ? "Sharing..."
                                    : "Share"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </>
    );
}