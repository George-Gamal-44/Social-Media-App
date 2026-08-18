import { useState } from "react";
import { Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function UpdateComment({ postId, commentId }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const queryClient = useQueryClient();

    const form = useForm({
        defaultValues: {
            content: "",
        },
    });

    const { register, handleSubmit, reset } = form;

    async function updateComment(values) {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("content", values.content);

            if (values.image?.length > 0) {
                formData.append("image", values.image[0]);
            }

            let res = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`, formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "userToken"
                        )}`,
                    },
                }
            );

            if (res.data.success) {
                toast.success("Comment updated successfully 🎉");

                reset();
                setIsOpen(false);

                queryClient.invalidateQueries({
                    queryKey: ["postComments", postId],
                });

                // تحديث Home
                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                // تحديث UserPosts / Profile
                queryClient.invalidateQueries({
                    queryKey: ["userPosts"],
                });

                // تحديث PostDetails نفسه
                queryClient.invalidateQueries({
                    queryKey: ["singlePost", postId],
                });
            }
        } catch (err) {
            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Failed to update comment"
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
                // className="px-5 py-2.5 rounded-xl bg-blue-500 from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                className='cursor-pointer bg-sky-400 hover:bg-sky-600 text-white m-1.5 px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50'

            >
                Update Comment
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">
                        <h2 className="text-2xl font-bold mb-4">
                            Update Comment
                        </h2>

                        <form>
                            <Input
                                label="Content"
                                placeholder="Write your comment..."
                                variant="bordered"
                                size="lg"
                                className="m-2"
                                type="text"
                                {...register("content")}
                            />

                            <div className="flex justify-end gap-3 mt-5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        reset();
                                        setIsOpen(false);
                                    }}
                                    disabled={loading}
                                    className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit(updateComment)}
                                    disabled={loading}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 cursor-pointer"
                                >
                                    {loading
                                        ? "Updating..."
                                        : "Update Comment"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}