import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn, role, setIsLoggedIn }) {
    return (
        <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-indigo-700 via-purple-700 to-blue-700 backdrop-blur-md shadow-lg border-b border-white/10 z-50">
            <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
                {/* Brand */}
                <Link
                    to="/"
                    className="text-2xl font-bold tracking-wide text-white hover:text-indigo-200 transition duration-300"
                >
                    Saksham Portal
                </Link>

                {/* Nav Links */}
                <div className="space-x-6 text-sm font-semibold text-gray-100">
                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/"
                                className="hover:text-indigo-200 transition duration-200"
                            >
                                Home
                            </Link>

                            {role === "ROLE_ADMIN" && (
                                <Link
                                    to="/admin"
                                    className="hover:text-indigo-200 transition duration-200"
                                >
                                    Admin
                                </Link>
                            )}

                            <button
                                onClick={() => setIsLoggedIn(false)}
                                className="bg-white/20 hover:bg-white/30 text-white px-4 py-1 rounded-lg transition duration-200"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="hover:text-indigo-200 transition duration-200"
                            >
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="hover:text-indigo-200 transition duration-200"
                            >
                                Signup
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
