import { useState } from "react";
import { Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

export default function ChangePassword() {
    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    const form = useForm({
        defaultValues: {
            password: "",
            newPassword: "",
        },
    });

    const { register, handleSubmit, reset } = form;

    async function changePassword(values) {
        try {
            setLoading(true);

            let res = await axios.patch("https://route-posts.routemisr.com/users/change-password", {
                password: values.password,
                newPassword: values.newPassword,
            },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            if (res.data.success) {
                toast.success("Password changed successfully 🎉");

                localStorage.setItem("userToken",
                    res.data.data.token
                );

                reset();
            }
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to change password"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full max-w-md mx-auto mt-10 bg-gray-400 rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-bold text-center mb-6">
                Change Password
            </h2>

            <form
                onSubmit={handleSubmit(changePassword)}
                className="space-y-4"
            >

                {/* Current Password */}
                <div className="relative w-full">
                    <Input
                        label="Current Password"
                        placeholder="Enter your current password"
                        type={showPassword ? "text" : "password"}
                        variant="bordered"
                        size="lg"
                        className="w-full"
                        {...register("password", {
                            required: true,
                        })}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-gray-500 hover:text-gray-700 cursor-pointer"
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>
                </div>

                {/* New Password */}
                <div className="relative w-full">
                    <Input
                        label="New Password"
                        placeholder="Enter your new password"
                        type={showNewPassword ? "text" : "password"}
                        variant="bordered"
                        size="lg"
                        className="w-full"
                        {...register("newPassword", {
                            required: true,
                        })}
                    />

                    <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-gray-500 hover:text-gray-700 cursor-pointer"
                    >
                        {showNewPassword ? "🙈" : "👁️"}
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Changing..." : "Change Password"}
                </button>

            </form>
        </div>
    );
}