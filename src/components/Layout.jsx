import { Link } from "react-router-dom";
import { logout } from "../services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Login_bg from "../assets/Login_bg.gif";
import { BarChart3, Box, Home, LogOutIcon, Menu, Users2, X } from "lucide-react";

function Layout({ children }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);


    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="flex min-h-screen bg-gray-800" style={{
            backgroundImage: `url(${Login_bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full bg-gray-900 text-white p-5 z-50 transition-all duration-300
    ${open ? "w-64" : "w-20"}`}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    {open && <h2 className="text-2xl font-bold">Menu</h2>}
                    <button onClick={() => setOpen(!open)} className="text-xl">
                        {open ? <X/> : <Menu/>}
                    </button>
                </div>

                {/* Menu */}
                <ul className="space-y-6">

                    <li className="flex items-center gap-3">
                        <Link to="/home" className="flex items-center gap-3 hover:text-amber-400">
                            <span><Home/></span>
                            {open && <span>Home</span>}
                        </Link>
                    </li>

                    <li className="flex items-center gap-3">
                        <Link to="/dashboard" className="flex items-center gap-3 hover:text-amber-400">
                            <span><BarChart3/></span>
                            {open && <span>Dashboard</span>}
                        </Link>
                    </li>

                    <li className="flex items-center gap-3">
                        <Link to="/inventory" className="flex items-center gap-3 hover:text-amber-400">
                            <span><Box/></span>
                            {open && <span>Inventory</span>}
                        </Link>
                    </li>

                    <li className="flex items-center gap-3">
                        <Link to="/staff" className="flex items-center gap-3 hover:text-amber-400">
                            <span><Users2/></span>
                            {open && <span>Staff</span>}
                        </Link>
                    </li>

                    <li className="flex items-center gap-3">
    <button
        onClick={() => {
            const confirmLogout = window.confirm("Are you sure you want to logout?");
            if (confirmLogout) {
                handleLogout();
            }
        }}
        className="flex items-center gap-3 hover:text-red-400"
    >
        <span><LogOutIcon/></span>
        {open && <span>Logout</span>}
    </button>
</li>

                </ul>
            </div>

            {/* Overlay */}


            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${open ? "ml-64" : "ml-20"}`}>

                {/* Top Bar */}
                <div className="backdrop-blur-sm bg-black/60 shadow p-4 flex items-center justify-between sticky top-0 z-30">

                    {/* Left side */}
                    <div className="flex items-center text-white">
                        <h1 className="text-xl font-bold text-white">☕ Café Management System</h1>
                    </div>

                    {/* Right side menu */}
                    <div className="space-x-6 hidden md:flex">
                        <Link to="/home" className="hover:text-amber-500 text-white">Home</Link>
                        <Link to="/about" className="hover:text-amber-500 text-white">About</Link>
                        <Link to="/contact" className="hover:text-amber-500 text-white">Contact</Link>
                        <div className="relative">
                        </div>
                    </div>

                </div>
                {/* Page Content */}
                <div className="flex-1 p-4 overflow-auto">
                    {children}
                </div>

                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="fixed bottom-6 right-6 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-full shadow-lg z-50"
                >
                    ^
                </button>
            </div>
        </div>
    );
}

export default Layout;