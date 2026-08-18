import style from './UpdatePost.module.css';
import { useState } from "react";
import { Button, Input } from '@heroui/react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';

export default function UpdatePost({ postId }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    let queryClient = useQueryClient();


    console.log(postId);



    let form = useForm({
        defaultValues: {
            body: "",
            image: "",
        }
    })


    let { register, handleSubmit } = form

    async function updatePost(value) {
        try {
            setLoading(true);

            let formData = new FormData();

            formData.append("body", value.body);

            if (value.image?.length > 0) {
                formData.append("image", value.image[0]);
            }

            let res = await axios.put(`https://route-posts.routemisr.com/posts/${postId}`, formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }
            );

            if (res.data.success) {
                toast.success("Post updated successfully 🎉");



                queryClient.invalidateQueries({
                    queryKey: ["userPosts"],
                });
                form.reset();
                setIsOpen(false);
            }
            console.log(isOpen);
        } catch (err) {
            console.log(err);

            toast.error(
                err.response?.data?.error || "Failed to update post"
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
                Update Post
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">
                        <h2 className="text-2xl font-bold mb-4">
                            Update Post
                        </h2>

                        <form >
                            <Input
                                label="Body"
                                placeholder="What's on your mind?"
                                variant="bordered"
                                size="lg"
                                className="m-2"
                                type="text"
                                {...register("body")}

                            />

                            <Input
                                label="image"
                                placeholder="What's on your mind?"
                                variant="bordered"
                                size="lg"
                                className="m-2"
                                type="file"
                                {...register("image")}

                            />

                            <div className="flex justify-end gap-3 mt-5">

                                <button
                                    type="button"
                                    onClick={() => {
                                        form.reset();
                                        setIsOpen(false);
                                    }}
                                    className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit(updatePost)}
                                    disabled={loading}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 cursor-pointer"
                                >
                                    {loading ? "Updating..." : "Update Post"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}