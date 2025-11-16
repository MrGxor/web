// src/pages/CompleteProfile.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CompleteProfile = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("oauthUser");
    if (!savedUser) navigate("/login");
    else setUser(JSON.parse(savedUser));
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:4000/auth/complete-profile", {
        userId: user.id,
        username
      });
      localStorage.setItem("token", res.data.token);
      localStorage.removeItem("oauthUser");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Lengkapi profil gagal");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0e0e0e]">
      <div className="bg-[#1a1a1a] border border-[#ff5c1c]/40 p-8 rounded-2xl shadow-lg w-[90%] max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Lengkapi Profile
        </h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-[#0e0e0e] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#ff5c1c]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#ff5c1c] hover:bg-[#ff7333] text-white font-semibold py-2 rounded-lg transition duration-300"
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompleteProfile;
