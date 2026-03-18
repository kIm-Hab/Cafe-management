import Layout from "../components/Layout";
import bg from "../assets/cafe_home.jpg";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    const handleDashboard = () => {
            navigate("/dashboard");
        };
    const handleInventory = () => {
            navigate("/inventory");
        };
    const handleStaff = () => {
            navigate("/staff");
        };
    return (
        <Layout>
            <div className="relative min-h-screen overflow-hidden rounded-2">

                {/* Background */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url(${bg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 backdrop-blur-sm bg-black/60" />

                {/* Content */}
                <div className="relative z-10 text-white px-6 py-10 rounded-3">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-5xl font-bold">
                            ☕ Café Management System
                        </h1>
                        <p className="mt-3 text-lg text-gray-200">
                            Manage your café easily and efficiently
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center shadow-lg">
                            <h2 className="text-xl font-semibold">💰 Today Revenue</h2>
                            <p className="text-3xl mt-2 font-bold">$120</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center shadow-lg">
                            <h2 className="text-xl font-semibold">👥 Customers</h2>
                            <p className="text-3xl mt-2 font-bold">45</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center shadow-lg">
                            <h2 className="text-xl font-semibold">🧾 Orders</h2>
                            <p className="text-3xl mt-2 font-bold">60</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg text-center">
                        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>

                        <div className="flex flex-wrap justify-center gap-4">
                            <button onClick={handleDashboard} className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg">
                                📊 Dashboard
                            </button>
                            <button onClick={handleStaff} className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg">
                                Staff Management
                            </button>
                            <button onClick={handleInventory} className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-lg">
                                Inventory
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
}

export default Home;