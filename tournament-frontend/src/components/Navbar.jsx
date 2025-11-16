// Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0e0e0e]/90 backdrop-blur-lg border-b border-[#ff5c1c]/30 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src="/img/logo.png"
            alt="GXOR Logo"
            className="h-12 w-12 object-cover rounded-full border-2 border-[#ff5c1c] shadow-[0_0_12px_#ff5c1c80]"
          />
          <Link to="/">
            <h1 className="text-white text-xl font-extrabold tracking-wide cursor-pointer">
              <span className="text-[#ff5c1c]">FTCS</span> GXOR
            </h1>
          </Link>
        </div>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center space-x-10">
          <div className="flex space-x-8 text-white font-medium">
            <Link to="/register" className="hover:text-[#ff5c1c] transition">Register</Link>
            <Link to="/players" className="hover:text-[#ff5c1c] transition">Player</Link>
          </div>

          <Link
            to="/login"
            className="bg-[#ff5c1c] hover:bg-[#ff7333] text-white px-5 py-2 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-[#ff5c1c]/40"
          >
            Login
          </Link>
        </div>

        {/* Tombol Garis 3 (Mobile) */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden relative flex flex-col justify-between w-7 h-6 group"
        >
          <span
            className={`h-[3px] w-full rounded-full bg-[#ff5c1c] transition-all duration-300 shadow-[0_0_6px_#ff5c1c] ${
              open ? 'rotate-45 translate-y-[9px]' : ''
            }`}
          ></span>
          <span
            className={`h-[3px] w-full rounded-full bg-[#ff5c1c] transition-all duration-300 shadow-[0_0_6px_#ff5c1c] ${
              open ? 'opacity-0' : ''
            }`}
          ></span>
          <span
            className={`h-[3px] w-full rounded-full bg-[#ff5c1c] transition-all duration-300 shadow-[0_0_6px_#ff5c1c] ${
              open ? '-rotate-45 -translate-y-[9px]' : ''
            }`}
          ></span>
        </button>
      </div>

      {/* Dropdown Mobile */}
      <div
        className={`md:hidden absolute right-6 top-20 bg-[#141414]/95 border border-[#ff5c1c]/50 rounded-2xl shadow-[0_0_20px_#ff5c1c40] p-4 flex flex-col space-y-4 z-40 transition-all duration-300 origin-top-right ${
          open
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 -translate-y-5 pointer-events-none'
        }`}
      >
        <Link
          to="/register"
          onClick={() => setOpen(false)}
          className="text-white hover:text-[#ff5c1c] font-medium text-center transition"
        >
          Register
        </Link>
        <Link
          to="/players"
          onClick={() => setOpen(false)}
          className="text-white hover:text-[#ff5c1c] font-medium text-center transition"
        >
          Player
        </Link>
        <Link
          to="/login"
          onClick={() => setOpen(false)}
          className="bg-[#ff5c1c] hover:bg-[#ff7333] text-white px-6 py-2 rounded-xl font-semibold text-center transition-all duration-300 shadow-lg shadow-[#ff5c1c]/30"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
