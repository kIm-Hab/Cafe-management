import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";
import Login_bg from "../assets/Login_bg.gif";

function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (email && password) {
            login(); // later connect backend
            navigate("/home");
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen"
            style={{
                backgroundImage: `url(${Login_bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="flex rounded-2xl overflow-hidden shadow-lg">

                {/* LEFT SIDE (CLEANER) */}
                <div className="w-80 p-8 bg-black/70 backdrop-blur-md text-white flex flex-col justify-center">
                    <h1 className="text-3xl font-bold mb-4">☕ Café System</h1>
                    <p className="text-gray-300 text-sm">
                        Manage your café operations efficiently — track sales, staff, and inventory all in one place.
                    </p>

                    <div className="mt-6 text-sm text-gray-400">
                        <p>✔ Easy management</p>
                        <p>✔ Real-time reports</p>
                        <p>✔ Staff monitoring</p>
                    </div>
                </div>

                {/* RIGHT SIDE (FORM) */}
                <div className="w-80 p-8 bg-white/70 backdrop-blur-md">

                    <h2 className="text-2xl font-bold mb-6 text-center">
                        {isLogin ? "Login" : "Register"}
                    </h2>

                    {/* Register extra field */}
                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full mb-3 p-2 border rounded-lg"
                            onChange={(e) => setName(e.target.value)}
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full mb-3 p-2 border rounded-lg"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full mb-4 p-2 border rounded-lg"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-amber-900 text-white p-2 rounded-lg hover:bg-amber-700"
                    >
                        {isLogin ? "Login" : "Register"}
                    </button>

                    {/* Switch button */}
                    <p className="text-center text-sm mt-4">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="ml-2 text-blue-600 hover:underline"
                        >
                            {isLogin ? "Register" : "Login"}
                        </button>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;