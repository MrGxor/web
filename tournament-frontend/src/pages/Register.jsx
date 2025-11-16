// src/pages/Register.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";

// Supabase client
const supabaseUrl = "https://hxlbkpskfyjdijuwkwdn.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4bGJrcHNrZnlqZGlqdXdrd2RuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNzczNjQsImV4cCI6MjA3ODc1MzM2NH0.f8SoZt48oNFV5flubhld6Ku3sPNhYWWozGccsoiuAsw";
const supabase = createClient(supabaseUrl, supabaseKey);

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await axios.post("http://localhost:4000/auth/register", formData);
      localStorage.setItem("token", res.data.token);
      setSuccess("Register sukses! Kamu akan diarahkan ke login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Register gagal. Coba lagi.");
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({ provider: "google" });
      if (error) setError("Google login gagal: " + error.message);
      else console.log("Redirecting to Google login...", data);
    } catch (err) {
      setError("Google login gagal: " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0e0e0e]">
      <div className="bg-[#1a1a1a] border border-[#ff5c1c]/40 p-8 rounded-2xl shadow-lg w-[90%] max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          📝 Register Player
        </h2>

        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4 text-center">{success}</p>}

        {/* Form register manual */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-[#0e0e0e] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#ff5c1c]"
              required
            />
          </div>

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
            Register
          </button>
        </form>

        {/* Google OAuth */}
        <button
          onClick={handleGoogleRegister}
          className="w-full bg-[#3b3b3b] text-white py-2 rounded-lg hover:bg-black transition flex items-center justify-center mt-4"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/800px-Google_Favicon_2025.svg.png"
            className="w-5 h-5 mr-2"
          />
          Daftar / Login dengan Google
        </button>

        <p className="text-center mt-4 text-gray-300">
          Sudah punya akun?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#ff5c1c] font-semibold cursor-pointer"
          >
            Login di sini
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
