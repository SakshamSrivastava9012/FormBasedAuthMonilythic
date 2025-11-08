import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ setIsLoggedIn, setRole }) {
    const [form, setForm] = useState({ username: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: form.username,  // ✅ use form.username
                    password: form.password,  // ✅ use form.password
                }),
                credentials: "include", // ✅ allow cookies/session
            });

            if (res.ok) {
                alert("Login successful!");
                setIsLoggedIn(true);
                setRole("ROLE_USER");
                navigate("/");
            } else {
                const text = await res.text();
                alert(text || "Invalid username or password");
            }
        } catch (err) {
            alert("Error: " + err.message);
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh]">
            <form
                onSubmit={handleSubmit}
                className="bg-gradient-to-b from-gray-900 to-gray-800 shadow-xl rounded-2xl p-8 w-96 text-white"
            >
                <h2 className="text-2xl font-bold mb-6 text-center text-purple-400">
                    Welcome Back
                </h2>

                <label className="block mb-1 text-sm">Username</label>
                <input
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={form.username}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 rounded-lg bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                />

                <label className="block mb-1 text-sm">Password</label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 rounded-lg bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-semibold"
                >
                    Login
                </button>

                <p className="text-center mt-4 text-sm text-gray-400">
                    Don’t have an account?{" "}
                    <a href="/signup" className="text-purple-400 hover:underline">
                        Create one
                    </a>
                </p>
            </form>
        </div>
    );
}
