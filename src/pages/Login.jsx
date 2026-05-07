import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Login_bg from "../assets/Login_bg.gif";

function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async () => {
    const payload = {
        email,
        password
    };

    console.log("SENDING:", payload);

    try {
        const res = await axios.post(
            "http://localhost/cafe-api/auth/login.php",
            payload,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("RESPONSE:", res.data);

        // ✅ SUCCESS LOGIN
        if (res.data.success) {

            // store user in localStorage
            localStorage.setItem("user", JSON.stringify(res.data.user));

            console.log("STORED USER:", localStorage.getItem("user"));

            // go to home page
            navigate("/home");

        } 
        // ❌ FAILED LOGIN
        else {
            alert(res.data.message || "Login failed");
        }

    } catch (err) {
        console.log("ERROR:", err);
        alert("Server error");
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

                {/* LEFT SIDE */}
                <div className="w-80 p-8 bg-black/70 backdrop-blur-md text-white flex flex-col justify-center">
                    <h1 className="text-3xl font-bold mb-4">☕ Café System</h1>
                    <p className="text-gray-300 text-sm">
                        Manage your café operations efficiently.
                    </p>
                </div>

                {/* RIGHT SIDE */}
                <div className="w-80 p-8 bg-white/70 backdrop-blur-md">

                    <h2 className="text-2xl font-bold mb-6 text-center">
                        {isLogin ? "Login" : "Register"}
                    </h2>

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