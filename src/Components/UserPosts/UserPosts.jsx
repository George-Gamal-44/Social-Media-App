import React, { useState } from 'react';
import style from './UserPosts.module.css';
import axios from 'axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import Comment from '../Comment/Comment';
import ModalCreateComment from '../ModalCreateComment/ModalCreateComment';
import UpdatePost from '../UpdatePost/UpdatePost';
import toast from 'react-hot-toast';
import LikePost from '../LikePost/LikePost';
import SharePost from '../SharePost/SharePost';

export default function UserPosts({ userId }) {

    const [deletingPostId, setDeletingPostId] = useState(null);
    const queryClient = useQueryClient();

    console.log("USER ID:", userId);
    async function getUserPosts() {

        let res = await axios.get(`https://route-posts.routemisr.com/users/${userId}/posts`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                },
            }
        );


        return res;
    }

    const { data, isLoading, isError, erro } = useQuery({

        queryKey: ["userPosts", userId],

        queryFn: getUserPosts,

        select: (res) =>
            res.data.data.posts,

    });




    async function deletePost(id) {
        try {
            setDeletingPostId(id);

            let res = await axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                },
            }
            );


            if (res.data.success) {
                toast.success("Post deleted successfully 🗑️");

                queryClient.invalidateQueries({
                    queryKey: ["userPosts"],
                });

                queryClient.invalidateQueries({
                    queryKey: ["singlePost"],
                });
            }

        } catch (err) {
            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Failed to delete post"
            );

        } finally {
            setDeletingPostId(null);
        }
    }

    if (isLoading) {

        return (
            <div className="flex justify-center items-center py-10">

                <span className="loader"></span>

            </div>
        );
    }


    if (isError) {
        return (
            <p className="text-center text-red-500">
                {error?.message ||
                    "Failed to load posts"}
            </p>
        );
    }
    return (

        <>


            <div className="text-center my-6">

                <h2 className="text-4xl font-bold text-gray-800">

                    User Posts

                </h2>

                <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>

            </div>



            {data?.map((post) => (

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
                        my-6
                        p-4
                    "
                >

                    <Link
                        to={`/postDetails/${post._id}`}
                    >

                        <div>

                            {/* User */}

                            <div className="flex items-center gap-3 mb-4">

                                <img
                                    src={post.user?.photo}
                                    alt={post.user?.name}
                                    className="
                                        w-12
                                        h-12
                                        rounded-full
                                        object-cover
                                    "
                                />

                                <div>

                                    <h2 className="font-bold">

                                        {post.user?.name}

                                    </h2>

                                    <p className="text-sm text-gray-500">

                                        {post.createdAt}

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
                                        rounded-lg
                                    "
                                />

                            )}

                        </div>

                    </Link>

                    {post.topComment && (

                        <Comment
                            comment={post.topComment}
                            postId={post._id}
                            currentUserId={userId}
                        />

                    )}


                    <div className="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                        mt-5
                    ">


                        <ModalCreateComment
                            postId={post._id}
                        />



                        <UpdatePost
                            postId={post._id}
                        />



                        <button
                            type="button"
                            onClick={() => deletePost(post._id)}
                            disabled={deletingPostId === post._id}
                            className="cursor-pointer bg-red-600 hover:bg-red-700 text-white m-1.5 px-4 py-2 rounded-lg transition duration-200 disabled:opacity-5"
                        >
                            {deletingPostId === post._id
                                ? "Deleting..."
                                : "Delete Post"}
                        </button>


                        {/* Like */}

                        <LikePost
                            postId={post._id}
                            likes={post.likes}
                            likesCount={post.likesCount}
                            currentUserId={userId}
                            userId={userId}
                        />


                        {/* Share */}
                        <SharePost
                            postId={post._id}
                            postOwnerName={
                                post.sharedPost?.user?.name ||
                                post.user?.name
                            }
                        />

                    </div>

                </div>

            ))}

        </>

    );
}