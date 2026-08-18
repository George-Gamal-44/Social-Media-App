import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white mt-10">
            <div className="w-[90%] md:w-[80%] lg:w-[75%] mx-auto py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h2 className="text-3xl font-bold mb-3">
                            <Link
                                to="/"
                                className="hover:text-blue-500 transition"
                            >
                                Social<span className="text-blue-500">App</span>
                            </Link>
                        </h2>
                        <p className="text-gray-400 leading-7">
                            Connect with friends, share your thoughts,
                            and discover new posts every day.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="hover:text-blue-500 transition"
                                >
                                    🏠 Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/profile"
                                    className="hover:text-blue-500 transition"
                                >
                                    👤 Profile
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/SavedPosts"
                                    className="hover:text-blue-500 transition"
                                >
                                    💾 Saved Posts
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/FollowingUsers"
                                    className="hover:text-blue-500 transition"
                                >
                                    ❤️ Following
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/followSuggestions"
                                    className="hover:text-blue-500 transition"
                                >
                                    👥 Follow Suggestions
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/notifications"
                                    className="hover:text-blue-500 transition"
                                >
                                    🔔 Notifications
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/profile"
                                    className="hover:text-blue-500 transition"
                                >
                                    🔐 Change Password
                                </Link>
                            </li>

                        </ul>
                    </div>


                    {/* Community */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">
                            Community
                        </h3>

                        <ul className="space-y-2">

                            <li>
                                <Link
                                    to="/"
                                    className="hover:text-blue-500 transition"
                                >
                                    📝 Posts
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/followSuggestions"
                                    className="hover:text-blue-500 transition"
                                >
                                    👥 Find People
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/profile"
                                    className="hover:text-blue-500 transition"
                                >
                                    👨‍👩‍👧‍👦 My Community
                                </Link>
                            </li>

                        </ul>
                    </div>


                    {/* Follow Us */}
                    <div>

                        <h3 className="text-lg font-semibold mb-4">
                            Follow Us
                        </h3>

                        <p className="text-gray-400 mb-4">
                            Stay connected with us.
                        </p>

                        <div className="flex gap-3">

                            {/* Facebook */}
                            <a
                                href="https://www.facebook.com/georgegamalanwar.jesus"
                                target="_blank"
                                rel="noreferrer"
                                className=" w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition duration-300 font-bol"
                            >
                                f
                            </a>


                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/george___gamal/"
                                target="_blank"
                                rel="noreferrer"
                                className=" w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-pink-600 transition duration-300 font-bol"
                            >
                                ◎
                            </a>


                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/in/george-gamal11/"
                                target="_blank"
                                rel="noreferrer"
                                className=" w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-700 transition duration-300 font-bol"
                            >
                                in
                            </a>


                            {/* GitHub */}
                            <a
                                href="https://github.com/George-Gamal-44"
                                target="_blank"
                                rel="noreferrer"
                                className=" w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-gray-600 transition duration-300 font-bol"
                            >
                                GH
                            </a>

                        </div>

                    </div>

                </div>


                {/* Divider */}
                <div className="border-t border-slate-700 mt-10 pt-6">

                    <div className="flex flex-col md:flex-row justify-between items-center gap-3">

                        <p className="text-sm text-gray-500">
                            © {new Date().getFullYear()} SocialApp.
                            All rights reserved.
                        </p>
                    </div>

                </div>

            </div>
        </footer>
    );
}