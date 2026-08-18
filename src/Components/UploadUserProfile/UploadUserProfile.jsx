import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function UploadUserProfile() {
    const [isOpen, setIsOpen] = useState(false);
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    let queryClient = useQueryClient()

    async function uploadPhoto(e) {
        e.preventDefault();

        if (!image) {
            toast.error("Please select an image", {
                duration: 3000,
                style: {
                    background: "#ef4444",
                    color: "#fff",
                    borderRadius: "10px",
                },
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("photo", image);

            const token = localStorage.getItem("userToken");

            const { data } = await axios.put("https://route-posts.routemisr.com/users/upload-photo", formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log(data);

            toast.success("Photo uploaded successfully!", {
                duration: 3000,
                style: {
                    background: "#0891b2",
                    color: "#fff",
                    borderRadius: "10px",
                },
            });

            queryClient.invalidateQueries({
                queryKey: ["userInfo"],
            });

            setImage(null);
            setIsOpen(false);
        } catch (error) {
            console.log(error.response?.data || error.message);

            // toast.error(error.response?.data?.message || "Failed to upload image", {
            //     duration: 3000,
            //     style: {
            //         background: "#ef4444",
            //         color: "#fff",
            //         borderRadius: "10px",
            //     },
            // });
        } finally {
            setLoading(false);
        }
    }
    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
            > Upload Photo</button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">
                        <h2 className="text-2xl font-bold mb-5">
                            Upload Profile Photo
                        </h2>

                        <form onSubmit={uploadPhoto}>
                            <input
                                type="file"
                                accept="image/*"
                                className="w-full border p-2 rounded cursor-pointer"
                                onChange={(e) => setImage(e.target.files[0])}
                            />

                            {image && (
                                <p className="mt-3 text-sm text-gray-600">
                                    Selected: {image.name}
                                </p>
                            )}

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsOpen(false);
                                        setImage(null);
                                    }} className="border px-4 py-2 rounded-lg cursor-pointer" >Cancel </button>

                                <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer disabled:opacity-50" >
                                    {loading ? "Uploading..." : "Upload"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}