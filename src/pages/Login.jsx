import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = () => {
        // (later connect backend)
        if (email && password) {
            login(); // save auth
            navigate("/home");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-amber-500">
            
            <div className="bg-amber-600 p-8 rounded-2xl shadow-md w-80">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-4 p-2 border rounded-lg focus:outline-none"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border rounded-lg focus:outline-none "
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-amber-950 text-white p-2 rounded-lg hover:bg-amber-800"
                >
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;