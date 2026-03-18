import { Link } from "react-router-dom";
import { logout } from "../services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Layout({ children }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);


    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="flex min-h-screen bg-gray-800">

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-5 z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white"> Menu</h2>
                    <button onClick={() => setOpen(false)}>✖</button>
                </div>

                {/* Menu */}
                <ul className="space-y-4">
                    <li>
                        <Link to="/home" onClick={() => setOpen(false)} className="hover:text-gray-300">🏠 Home</Link>
                    </li>
                    <li>
                        <Link to="/dashboard" onClick={() => setOpen(false)} className="hover:text-gray-300">📊 Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/inventory" onClick={() => setOpen(false)} className="hover:text-gray-300">📦 Inventory</Link>
                    </li>
                    <li>
                        <Link to="/staff" onClick={() => setOpen(false)} className="hover:text-gray-300">👥 Staff</Link>
                    </li>
                    <li>
                        <button onClick={handleLogout} className="hover:text-gray-300">🚪 Logout</button>
                    </li>
                </ul>
            </div>

            {/* Overlay */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col">

                {/* Top Bar */}
                <div className="bg-amber-900 shadow p-4 flex items-center justify-between sticky top-0 z-30">

                    {/* Left side */}
                    <div className="flex items-center text-white">
                        <button
                            onClick={() => setOpen(true)}
                            className="text-2xl mr-4"
                        >
                            ☰
                        </button>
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