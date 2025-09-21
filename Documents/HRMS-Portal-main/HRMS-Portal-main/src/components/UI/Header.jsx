import React, { useState } from "react";
import { FiBell, FiSearch, FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";

const notifications = [
  { id: 1, message: "New task assigned to you", time: "2m ago" },
  { id: 2, message: "Project deadline approaching", time: "1h ago" },
  { id: 3, message: "New comment on your report", time: "3h ago" },
];

const Header = ({ userName = "Ashish" }) => {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 shadow-xl rounded-b-2xl relative">

      {/* Left: Greeting */}
      <div className="flex flex-col">
        <span className="text-gray-600 text-sm">Welcome back,</span>
        <span className="text-lg font-semibold text-gray-800">{userName} 👋</span>
      </div>

      {/* Center: Search Bar with shimmer, glow, floating shine & hover ripple */}
      <div className="flex-1 mx-6 relative">
        <motion.input
          type="text"
          placeholder="Search for stats, tasks or users..."
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-400 bg-gray-100 shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300 relative z-10 text-gray-800 placeholder-transparent"
          whileFocus={{ scale: 1.02, boxShadow: "0 0 25px rgba(59,130,246,0.25)" }}
        />
        {/* Placeholder animation */}
        <span className="absolute top-2.5 left-10 text-gray-500 text-sm pointer-events-none animate-placeholder animate-glow">
          Search for stats, tasks or users...
        </span>
        <FiSearch className="absolute top-2.5 left-3 text-gray-500 text-lg z-20" />

        {/* Floating shine overlay */}
        <span className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden">
          <span className="absolute top-0 left-[-75%] w-2/3 h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 rounded-xl animate-floating-shine"></span>
        </span>

        {/* Hover ripple particles */}
        <span className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden">
          <span className="absolute w-1 h-1 bg-white/40 rounded-full animate-ripple-particles"></span>
        </span>
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-4 relative">
        {/* Notification */}
        <button
          onClick={() => setShowNotif(!showNotif)}
          className="relative text-gray-600 hover:text-indigo-600 text-2xl transition"
        >
          <FiBell />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></span>
        </button>

        {/* Notification Dropdown */}
        {showNotif && (
          <div className="absolute right-14 top-12 w-80 bg-white shadow-xl rounded-xl overflow-hidden z-50">
            <div className="p-4 font-semibold border-b">Notifications</div>
            <ul className="max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <li
                  key={notif.id}
                  className="px-4 py-3 hover:bg-gray-50 transition flex justify-between items-center"
                >
                  <span className="text-gray-700 text-sm">{notif.message}</span>
                  <span className="text-gray-400 text-xs">{notif.time}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-200 transition"
          >
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="User"
              className="w-10 h-10 rounded-full object-cover border"
            />
            <FiChevronDown className="text-gray-600" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white shadow-xl rounded-xl overflow-hidden z-50">
              <ul>
                <li className="px-4 py-3 hover:bg-gray-50 cursor-pointer">Profile</li>
                <li className="px-4 py-3 hover:bg-gray-50 cursor-pointer">Settings</li>
                <li className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-red-500 font-medium">
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Animation styles */}
      <style>
        {`
          @keyframes shimmer {
            0% { background-position: -200% 0%; }
            100% { background-position: 200% 0%; }
          }
          @keyframes placeholderSlide {
            0% { transform: translateX(0%); opacity: 0.6; }
            50% { transform: translateX(5%); opacity: 1; }
            100% { transform: translateX(0%); opacity: 0.6; }
          }
          @keyframes glowSlide {
            0% { background-position: -200% 0%; }
            100% { background-position: 200% 0%; }
          }
          @keyframes floatingShine {
            0% { left: -75%; }
            100% { left: 100%; }
          }
          @keyframes rippleParticles {
            0% { transform: translate(0, 0) scale(0); opacity: 0.6; }
            50% { transform: translate(3px, -3px) scale(1); opacity: 0.3; }
            100% { transform: translate(0, 0) scale(0); opacity: 0.6; }
          }

          .animate-placeholder {
            display: inline-block;
            animation: placeholderSlide 3s ease-in-out infinite;
          }
          .animate-glow {
            background: linear-gradient(90deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.2) 100%);
            background-size: 200% 100%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: glowSlide 2s linear infinite;
          }
          .animate-floating-shine {
            animation: floatingShine 2s linear infinite;
          }
          .animate-ripple-particles {
            animation: rippleParticles 2s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Header;
