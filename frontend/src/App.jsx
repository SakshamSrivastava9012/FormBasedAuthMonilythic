import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import AdminPage from "./pages/AdminPage";

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState("");

    return (
        <Router>
            <Navbar isLoggedIn={isLoggedIn} role={role} setIsLoggedIn={setIsLoggedIn} />
            <Routes>
                <Route path="/" element={isLoggedIn ? <HomePage /> : <Navigate to="/login" />} />
                <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} setRole={setRole} />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/admin" element={isLoggedIn && role === "ROLE_ADMIN" ? <AdminPage /> : <Navigate to="/" />} />
            </Routes>
        </Router>
    );
}
