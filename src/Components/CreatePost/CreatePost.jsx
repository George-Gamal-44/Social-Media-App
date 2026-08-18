import React, { useState } from 'react';
import style from './CreatePost.module.css';
import { Button, Input } from '@heroui/react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export default function CreatePost() {
    const [loading, setLoading] = useState(false);
    const queryClient = useQueryClient();


    let form = useForm({
        defaultValues: {
            body: '',
            image: "",
        }
    })


    let { register, handleSubmit } = form


    async function createPost(values) {
        try {
            setLoading(true);

            let formData = new FormData();

            // Body
            if (values.body?.trim()) {
                formData.append("body", values.body);
            }

            // Image - Optional
            if (values.image && values.image.length > 0) {
                formData.append("image", values.image[0]);
            }

            const res = await axios.post("https://route-posts.routemisr.com/posts", formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                    },
                }
            );


            if (res.data.message === "post created successfully") {
                form.reset();

                // تحديث Home
                queryClient.invalidateQueries({
                    queryKey: ["getAllPosts"],
                });

                // تحديث User Posts لو محتاج
                queryClient.invalidateQueries({
                    queryKey: ["userPosts"],
                });

                toast.success("Post created successfully 🎉",
                    {
                        duration: 3000,
                        style: {
                            background: "#0891b2",
                            color: "#fff",
                            borderRadius: "10px",
                        },
                    }
                );
            }

        } catch (err) {
            console.log(
                "Create Post Error:",
                err.response?.data
            );

            toast.error(
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Failed to create post",
                {
                    duration: 3000,
                    style: {
                        background: "#0891b2",
                        color: "#fff",
                        borderRadius: "10px",
                    },
                }
            );

        } finally {
            setLoading(false);
        }
    }
    return <>
        <form className="max-w-2xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6 space-y-5 " onSubmit={handleSubmit(createPost)}>
            <h2 className="text-2xl font-bold text-center">
                Create Post
            </h2>

            <Input
                label="Body"
                placeholder="What's on your mind?"
                variant="bordered"
                size="lg"
                className="m-2"
                type="text"
                {...register('body')}
            />

            <Input
                label="image (Optional)"
                type="file"
                variant="bordered"
                accept="image/*"

                {...register('image')}
            />

            <Button
                type="submit"
                color="primary"
                className="w-full font-semibold"
                isLoading={loading}
                isDisabled={loading}
            >
                {loading ? "Publishing..." : "Publish Post"}
            </Button>
        </form>
    </>

}