import { Link, useNavigate } from "react-router-dom";
import { logout, getUser } from "../services/auth";
import { useState } from "react";
import Login_bg from "../assets/Login_bg.gif";
import {
    BarChart3,
    Box,
    Home,
    LogOutIcon,
    Menu,
    Users2,
    X,
    UserIcon
} from "lucide-react";

function Layout({ children }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const user = getUser(); // 👈 get logged in user

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div
            className="flex min-h-screen bg-gray-800"
            style={{
                backgroundImage: `url(${Login_bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full bg-gray-900 text-white p-5 z-50 transition-all duration-300
                ${open ? "w-64" : "w-20"}`}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    {open && <h2 className="text-2xl font-bold">Menu</h2>}
                    <button onClick={() => setOpen(!open)} className="text-xl">
                        {open ? <X /> : <Menu />}
                    </button>
                </div>

                {/* 👤 USER PROFILE */}
                <div className="flex items-center gap-3 mb-6 border-b border-gray-700 pb-4">
                    
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold">
                        {user?.email?.charAt(0).toUpperCase() || "U"}
                    </div>

                    {/* Info */}
                    {open && (
                        <div className="text-sm">
                            <p className="font-semibold">
                                {user?.email || "Guest"}
                            </p>
                            <p className="text-gray-400 text-xs">
                                {user?.role || ""}
                            </p>
                        </div>
                    )}
                </div>

                {/* Menu */}
                <ul className="space-y-6">

                    <li>
                        <Link to="/home" className="flex items-center gap-3 hover:text-amber-400">
                            <Home />
                            {open && <span>Home</span>}
                        </Link>
                    </li>

                    {user?.role === "admin" && (
    <li>
        <Link
            to="/users"
            className="flex items-center gap-3 hover:text-amber-400"
        >
            <UserIcon />
            {open && <span>Users</span>}
        </Link>
    </li>
)}

                    <li>
                        <Link to="/dashboard" className="flex items-center gap-3 hover:text-amber-400">
                            <BarChart3 />
                            {open && <span>Dashboard</span>}
                        </Link>
                    </li>

                    <li>
                        <Link to="/inventory" className="flex items-center gap-3 hover:text-amber-400">
                            <Box />
                            {open && <span>Inventory</span>}
                        </Link>
                    </li>

                    <li>
                        <Link to="/staff" className="flex items-center gap-3 hover:text-amber-400">
                            <Users2 />
                            {open && <span>Staff</span>}
                        </Link>
                    </li>

                    <li>
                        <button
                            onClick={() => {
                                const confirmLogout = window.confirm("Are you sure you want to logout?");
                                if (confirmLogout) {
                                    handleLogout();
                                }
                            }}
                            className="flex items-center gap-3 hover:text-red-400"
                        >
                            <LogOutIcon />
                            {open && <span>Logout</span>}
                        </button>
                    </li>

                </ul>
            </div>

            {/* Main Content */}
            <div
                className={`flex-1 flex flex-col transition-all duration-300 ${
                    open ? "ml-64" : "ml-20"
                }`}
            >

                {/* Top Bar */}
                <div className="backdrop-blur-sm bg-black/60 shadow p-4 flex items-center justify-between sticky top-0 z-30">

                    {/* Left */}
                    <h1 className="text-xl font-bold text-white">
                        ☕ Café Management System
                    </h1>

                    {/* Right Menu */}
                    <div className="space-x-6 hidden md:flex text-white">
                        <Link to="/home" className="hover:text-amber-500">Home</Link>
                        <Link to="/about" className="hover:text-amber-500">About</Link>
                        <Link to="/contact" className="hover:text-amber-500">Contact</Link>
                    </div>

                </div>

                {/* Page Content */}
                <div className="flex-1 p-4 overflow-auto">
                    {children}
                </div>

                {/* Scroll to top */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="fixed bottom-6 right-6 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-full shadow-lg z-50"
                >
                    ↑
                </button>

            </div>
        </div>
    );
}

export default Layout;