import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function ModalCreateComment({ postId }) {
    const [isOpen, setIsOpen] = useState(false);
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);


    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            content: "",
            image: "",
        },
    });

    async function submitComment(values) {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("content", values.content);

            if (values.image && values.image.length > 0) {
                formData.append("image", values.image[0]);
            }

            let { data } = await axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`, formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }
            );

            toast.success("Comment added successfully!", {
                duration: 3000,
                style: {
                    background: "#0891b2",
                    color: "#fff",
                    borderRadius: "10px",
                },
            });

            queryClient.invalidateQueries({
                queryKey: ["postComments", postId],
            });

            queryClient.invalidateQueries({
                queryKey: ["singlePost", postId],
            });

            queryClient.invalidateQueries({
                queryKey: ["userPosts"],
            });

            queryClient.invalidateQueries({
                queryKey: ["getAllPosts"],
            });


            reset();
            setIsOpen(false);

        } catch (error) {
            console.log(error.response?.data);

            toast.error(
                error.response?.data?.message || "Failed to add comment",
                {
                    duration: 3000,
                    style: {
                        background: "#dc2626",
                        color: "#fff",
                        borderRadius: "10px",
                    },
                }
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                // className="bg-blue-600 text-white px-3 py-2 m-2 rounded-lg cursor-pointer"
                className='cursor-pointer bg-blue-600 hover:bg-blue-700 text-white m-1.5 px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50'

            >
                Add Comment
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">
                        <h2 className="text-2xl font-bold mb-4">
                            Add Comment
                        </h2>

                        <form onSubmit={handleSubmit(submitComment)}>
                            <textarea
                                className="w-full border rounded-lg p-3 h-15"
                                placeholder="Write your comment..."
                                {...register("content", {
                                    // required: true,
                                })}
                            />

                            <input
                                type="file"
                                className="mt-3 cursor-pointer"
                                {...register("image")}
                            />

                            <div className="flex justify-end gap-3 mt-5">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="border px-4 py-2 rounded-lg cursor-pointer"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Adding..." : "Add"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}