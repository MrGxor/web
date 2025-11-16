// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import supabase from "../supabaseClient";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Email/password login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:4000/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login gagal");
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setError("");
    setLoadingGoogle(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin + "/oauth-callback",
          flowType: "pkce" // penting biar bisa exchangeCodeForSession
        },
      });
    } catch (err) {
      setError("Login Google gagal: " + err.message);
      setLoadingGoogle(false);
    }
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0e0e0e]">
      <div className="bg-[#1a1a1a] border border-[#ff5c1c]/40 p-8 rounded-2xl shadow-lg w-[90%] max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">🔐 Login Player</h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-[#0e0e0e] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#ff5c1c]"
              required
            />
          </div>
          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-[#0e0e0e] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#ff5c1c]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#ff5c1c] hover:bg-[#ff7333] text-white font-semibold py-2 rounded-lg transition duration-300"
          >
            Login
          </button>
        </form>

        <button
          onClick={handleGoogleLogin}
          disabled={loadingGoogle}
          className={`w-full mt-4 ${loadingGoogle ? "bg-gray-700" : "bg-[#3b3b3b]"} text-white py-2 rounded-lg hover:bg-black transition flex items-center justify-center`}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/800px-Google_Favicon_2025.svg.png"
            className="w-5 h-5 mr-2"
          />
          {loadingGoogle ? "Loading..." : "Login dengan Google"}
        </button>

        <p className="text-center mt-4 text-gray-300">
          Belum punya akun?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-[#ff5c1c] font-semibold cursor-pointer"
          >
            Daftar di sini
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
