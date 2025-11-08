import { useState } from "react";

export default function SignupPage() {
    const [form, setForm] = useState({ username: "", password: "", role: "ROLE_USER" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                alert("Signup successful!");
                setForm({ username: "", password: "", role: "ROLE_USER" });
            } else {
                alert("Signup failed: " + (await res.text()));
            }
        } catch (err) {
            alert("Error: " + err.message);
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-gray-100 pt-20">
            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-10 transform transition-all duration-500 hover:scale-[1.02]">
                <h2 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 drop-shadow-sm">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Username */}
                    <div>
                        <label className="block text-gray-300 mb-1 font-medium">Username</label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Enter your username"
                            value={form.username}
                            onChange={handleChange}
                            className="w-full bg-gray-800/80 border border-gray-700 p-3 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-gray-300 mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full bg-gray-800/80 border border-gray-700 p-3 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            required
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-gray-300 mb-1 font-medium">Role</label>
                        <select
                            name="role"
                            onChange={handleChange}
                            value={form.role}
                            className="w-full bg-gray-800/80 border border-gray-700 p-3 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        >
                            <option value="ROLE_USER">User</option>
                            <option value="ROLE_ADMIN">Admin</option>
                        </select>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                    >
                        Signup
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-400 mt-8">
                    Already have an account?{" "}
                    <a
                        href="/login"
                        className="text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-4 transition-all"
                    >
                        Login here
                    </a>
                </p>
            </div>
        </div>
    );
}
