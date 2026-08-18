import style from './Navbar.module.css';
import { useState } from "react";
import {
    Avatar,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
} from "@heroui/react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CounterContext } from '../../Context/CounterContext';
import { UserContext } from '../../Context/UserContext';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';




export default function Navbar() {



    async function getUserInfo() {
        return await axios.get("https://route-posts.routemisr.com/users/profile-data", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            },
        }
        );
    }


    let { data, isLoading, isError, error } = useQuery({
        queryKey: ["userInfo"],
        queryFn: getUserInfo,
        select: (data) => {

            return data.data.data.user
        }
    })





    const [isOpen, setIsOpen] = useState(false);

    let { count, setCount } = useContext(CounterContext)

    let { userLogin, setUserLogin } = useContext(UserContext)


    let navigate = useNavigate()


    function singnout() {
        localStorage.removeItem("userToken");
        navigate("/login")
        setUserLogin(null)
    }




    async function getUnreadCount() {
        return await axios.get("https://route-posts.routemisr.com/notifications/unread-count", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            },
        }
        );
    }


    let { data: unreadCount } = useQuery({
        queryKey: ["unreadNotifications"],
        queryFn: getUnreadCount,
        select: (res) => res.data.data.unreadCount,
        enabled: userLogin != null,
    });

    return (
        <>
            <nav className="text-white sticky top-0 z-50 border-b bg-blue-500 shadow-sm">

                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

                    {/* ================= LOGO ================= */}

                    <div className="flex flex-col items-start">

                        <h1 className="text-3xl font-bold text-white">
                            <Link to="/">
                                Social App
                            </Link>
                        </h1>

                    </div>


                    {/* ================= DESKTOP ================= */}

                    {userLogin != null ? (

                        <div className="hidden md:flex items-center gap-6">

                            {/* ================= NOTIFICATIONS ================= */}

                            <Link
                                to="/notifications"
                                className="relative flex items-center justify-center text-white hover:text-gray-200 transition"
                            >

                                <span className="text-2xl">
                                    🔔
                                </span>

                                {unreadCount > 0 && (
                                    <span
                                        className="
                                        absolute
                                        -top-2
                                        -right-3
                                        bg-red-600
                                        text-white
                                        text-xs
                                        font-bold
                                        min-w-5
                                        h-5
                                        px-1
                                        rounded-full
                                        flex
                                        items-center
                                        justify-center
                                        "
                                    >
                                        {unreadCount}
                                    </span>
                                )}

                            </Link>
                            <Link
                                to="/followSuggestions"
                                className="relative flex items-center justify-center text-white hover:text-gray-200 transition"
                            >

                                <span className="text-2xl">
                                    👥
                                </span>

                            </Link>




                            {/* ================= PROFILE DROPDOWN ================= */}

                            <Dropdown>

                                <DropdownTrigger>

                                    <img
                                        src={data?.photo}
                                        alt={data?.name}
                                        className="w-12 h-12 rounded-full object-cover cursor-pointer"
                                    />

                                </DropdownTrigger>


                                <Dropdown.Popover>

                                    <Dropdown placement="bottom-end">

                                        <DropdownMenu
                                            aria-label="Profile Actions"
                                            variant="flat"
                                        >

                                            {/* User Info */}

                                            <DropdownItem
                                                key="profile-info"
                                                className="h-14"
                                            >

                                                <div className="flex items-center gap-3 px-3 py-2 border-b border-gray-200">

                                                    <div>

                                                        <p className="text-xs text-gray-500">
                                                            Signed in as
                                                        </p>

                                                        <h3 className="font-semibold">
                                                            {data?.name}
                                                        </h3>

                                                        <p className="text-sm text-gray-500">
                                                            {data?.email}
                                                        </p>

                                                    </div>

                                                </div>

                                            </DropdownItem>


                                            {/* Profile */}

                                            <DropdownItem key="profile">

                                                <Link to="/profile" >
                                                    👤 Profile
                                                </Link>

                                            </DropdownItem>


                                            <DropdownItem>
                                                <Link
                                                    to="/SavedPosts"
                                                    className="flex items-center gap-2 w-full"
                                                    
                                                >
                                                    🔖 Saved Posts
                                                </Link>
                                            </DropdownItem>

                                            <DropdownItem>
                                                <Link
                                                    to="/FollowingUsers"
                                                    className="flex items-center gap-2 w-full"
                                                >
                                                    ❤️ Following
                                                </Link>
                                            </DropdownItem>
                                            {/* Sign Out */}
                                            <DropdownItem
                                                onClick={singnout}
                                                key="signout"
                                            >
                                                🔓 Sign Out
                                            </DropdownItem>
                                        </DropdownMenu>
                                    </Dropdown>
                                </Dropdown.Popover>
                            </Dropdown>
                        </div>
                    ) : (

                        /* ================= LOGIN / REGISTER ================= */

                        <ul className="hidden md:flex items-center gap-5">

                            <li>
                                <Link
                                    to="/login"
                                    className="hover:text-gray-200 transition"
                                >
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/register"
                                    className="hover:text-gray-200 transition"
                                >
                                    Register
                                </Link>
                            </li>

                        </ul>

                    )}


                    {/* ================= MOBILE BUTTON ================= */}

                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >

                        {isOpen ? (
                            <X size={28} />
                        ) : (
                            <Menu size={28} />
                        )}

                    </button>

                </div>


                {/* ================= MOBILE MENU ================= */}

                {isOpen && (

                    <div className="border-t text-black bg-white md:hidden">

                        {userLogin ? (

                            <ul className="flex flex-col gap-4 p-4">

                                {/* Notifications */}

                                <li className="flex items-center gap-6">

                                    {/* Notifications */}
                                    <Link
                                        to="/notifications"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition"
                                    >
                                        <span className="text-2xl">
                                            🔔
                                        </span>

                                        <span>
                                            Notifications
                                        </span>

                                        {unreadCount > 0 && (
                                            <span
                                                className=" bg-red-600 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-cente"
                                            >
                                                {unreadCount}
                                            </span>
                                        )}
                                    </Link>



                                    {/* Follow Suggestions */}
                                    <Link
                                        to="/followSuggestions"
                                        onClick={() => setIsOpen(false)}
                                        className=" flex items-center justify-center  text-gray-800 hover:text-blue-600 transitio "
                                        title="Follow Suggestions"
                                    >
                                        <span className='text-lg'>
                                            👥 Follow Suggestions
                                        </span>
                                    </Link>

                                </li>


                                {/* Profile Dropdown */}

                                <li>

                                    <Dropdown placement="bottom-end">

                                        <DropdownTrigger>

                                            <img
                                                src={data?.photo}
                                                alt={data?.name}
                                                className="w-12 h-12 rounded-full object-cover cursor-pointer"
                                            />

                                        </DropdownTrigger>


                                        <DropdownMenu
                                            aria-label="Profile Actions"
                                            variant="flat"
                                        >

                                            {/* User Info */}

                                            <DropdownItem
                                                key="mobile-profile-info"
                                                className="h-14"
                                            >

                                                <div className="flex items-center gap-3 px-3 py-2 border-b border-gray-200">

                                                    <div>

                                                        <p className="text-xs text-gray-500">
                                                            Signed in as
                                                        </p>

                                                        <h3 className="font-semibold">
                                                            {data?.name}
                                                        </h3>

                                                        <p className="text-sm text-gray-500">
                                                            {data?.email}
                                                        </p>

                                                    </div>

                                                </div>

                                            </DropdownItem>


                                            {/* Profile */}

                                            <DropdownItem key="mobile-profile">

                                                <Link
                                                    to="/profile"
                                                    onClick={() =>
                                                        setIsOpen(false)
                                                    }
                                                >
                                                    👤 Profile
                                                </Link>

                                            </DropdownItem>
                                            <DropdownItem>
                                                <Link
                                                    to="/SavedPosts"
                                                    className="flex items-center gap-2 w-full"
                                                    onClick={() =>
                                                        setIsOpen(false)
                                                    }
                                                >
                                                    🔖 Saved Posts
                                                </Link>
                                            </DropdownItem>

                                            <DropdownItem>
                                                <Link
                                                    to="/FollowingUsers"
                                                    className="flex items-center gap-2 w-full"
                                                    onClick={() =>
                                                        setIsOpen(false)
                                                    }
                                                >
                                                    ❤️ Following
                                                </Link>
                                            </DropdownItem>


                                            {/* Sign Out */}

                                            <DropdownItem
                                                onClick={singnout}
                                                key="mobile-signout"
                                            >
                                                🔓 Sign Out
                                            </DropdownItem>

                                        </DropdownMenu>

                                    </Dropdown>

                                </li>

                            </ul>

                        ) : (

                            /* ================= MOBILE LOGIN ================= */

                            <ul className="flex flex-col gap-4 p-4">

                                <li>

                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Login
                                    </Link>

                                </li>

                                <li>

                                    <Link
                                        to="/register"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Register
                                    </Link>

                                </li>

                            </ul>

                        )}

                    </div>

                )}

            </nav>
        </>
    );
}