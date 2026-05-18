import { useState } from "react";
import { login, register } from "../api/authApi";

export default function Auth({ onLogin }: { onLogin: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        const res = await register({email, password});
        console.log("REGISTER:", res);
    }

    const handleLogin = async () => {
        const res = await login({email, password});
        console.log("LOGIN:", res);

        if (res.access_token) {
            localStorage.setItem("token", res.access_token);
            onLogin();
        }
    };

    return (
        <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Welcome
            </h2>
            <div className="space-y-4">
                <input 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input 
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                />

                <div className="flex gap-3 pt-2">
                    <button
                    onClick={handleRegister}
                    className="flex-1 bg-gray-800 hover:bg-black text-white py-3 rounded-lg transition font-medium"
                    >
                        Register
                    </button>
                    <button
                    onClick={handleLogin}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition font-medium"
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    );
}