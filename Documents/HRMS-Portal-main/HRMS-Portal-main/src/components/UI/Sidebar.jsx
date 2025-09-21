// src/components/layout/Sidebar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FaHome, FaUsers, FaTasks, FaUserShield, FaCog, FaProjectDiagram, 
  FaCalendarCheck, FaFileAlt, FaBell, FaChartLine 
} from "react-icons/fa";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Profiles", path: "/profiles", icon: <FaUsers /> },
    { name: "Tasks", path: "/tasks", icon: <FaTasks /> },
    { name: "Role Manager", path: "/roles", icon: <FaUserShield /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Attendance", path: "/attendance", icon: <FaCalendarCheck /> },
    { name: "Documents", path: "/documents", icon: <FaFileAlt /> },
    { name: "Reports", path: "/reports", icon: <FaChartLine /> },
    { name: "Notifications", path: "/notifications", icon: <FaBell /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? 80 : 256 }}
      className="h-screen bg-white dark:bg-gray-900 backdrop-blur-md shadow-2xl flex flex-col transition-width duration-500 overflow-hidden relative"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <motion.div 
          className="text-2xl font-bold text-gray-800 dark:text-gray-100"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          HRMS Portal
        </motion.div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition"
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-2 mt-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, i) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? "bg-gray-700 text-white shadow-lg" 
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`
            }
          >
            <motion.span 
              className="text-lg"
              whileHover={{ scale: 1.2, rotate: 10, color: "#6B7280" }} // Tailwind gray-500
            >
              {item.icon}
            </motion.span>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: i * 0.05 }}
                className="font-medium"
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-400 text-center">
        &copy; 2025 HRMS Portal
      </div>
    </motion.div>
  );
};

export default Sidebar;
