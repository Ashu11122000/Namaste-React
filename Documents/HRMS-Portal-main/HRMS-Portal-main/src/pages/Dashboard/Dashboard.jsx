// src/pages/Dashboard/Dashboard.jsx
import React, { useState } from "react";
import Sidebar from "../../components/UI/Sidebar";
import Header from "../../components/UI/Header";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import {
  FaPlus, FaUserPlus, FaChartLine, FaChevronDown, FaChevronUp,
  FaMedal, FaCalendarAlt, FaBullhorn, FaUsers, FaChartPie,
  FaChartBar, FaClock, FaFileAlt
} from "react-icons/fa";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, XAxis, YAxis, 
  BarChart, Bar
} from "recharts";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';

// =================== Sample Data =================== //
const projects = [
  { id: 1, name: "HRMS Dashboard", progress: 75, owner: "Ashish", status: "On Track", sparkline: [20, 40, 50, 80, 75] },
  { id: 2, name: "Internal Portal", progress: 50, owner: "Priya", status: "At Risk", sparkline: [30, 20, 40, 50, 50] },
  { id: 3, name: "Onboarding Workflow", progress: 30, owner: "Ravi", status: "Delayed", sparkline: [10, 30, 20, 25, 30] },
  { id: 4, name: "Payroll Automation", progress: 90, owner: "Neha", status: "Completed", sparkline: [70, 80, 90, 85, 90] },
  { id: 5, name: "Recruitment Module", progress: 60, owner: "Amit", status: "On Track", sparkline: [50, 60, 55, 65, 60] },
  { id: 6, name: "Training Scheduler", progress: 20, owner: "Simran", status: "At Risk", sparkline: [10, 20, 15, 25, 20] },
];

const initialTasks = {
  todo: [
    { id: "1", title: "Design Dashboard UI", priority: "High", due: "2025-09-22", tag: "UI/UX" },
    { id: "2", title: "Fix Login Issues", priority: "Medium", due: "2025-09-25", tag: "Bug" },
    { id: "3", title: "Prepare Training Docs", priority: "Low", due: "2025-09-28", tag: "Docs" },
    { id: "8", title: "Update Employee Handbook", priority: "Medium", due: "2025-09-30", tag: "Docs" },
  ],
  inProgress: [
    { id: "4", title: "Build Employee API", priority: "High", due: "2025-09-24", tag: "Backend" },
    { id: "5", title: "Integrate Calendar", priority: "Low", due: "2025-09-27", tag: "Feature" },
    { id: "9", title: "Setup Notification Service", priority: "Medium", due: "2025-09-29", tag: "Backend" },
  ],
  done: [
    { id: "6", title: "Set Up Database", priority: "High", due: "2025-09-15", tag: "Database" },
    { id: "7", title: "Employee Role Mapping", priority: "Medium", due: "2025-09-18", tag: "Security" },
    { id: "10", title: "Completed UI Mockups", priority: "Low", due: "2025-09-16", tag: "UI/UX" },
  ],
};

const activityFeed = [
  { id: 1, time: "10:00 AM", activity: "John submitted timesheet." },
  { id: 2, time: "09:30 AM", activity: "Server maintenance completed." },
  { id: 3, time: "Yesterday", activity: "Priya added new employee record." },
  { id: 4, time: "Yesterday", activity: "HR updated holiday calendar." },
  { id: 5, time: "2 days ago", activity: "New feature deployed on staging." },
];

const performanceData = [
  { day: "Mon", productivity: 80, efficiency: 75 },
  { day: "Tue", productivity: 85, efficiency: 70 },
  { day: "Wed", productivity: 78, efficiency: 80 },
  { day: "Thu", productivity: 90, efficiency: 85 },
  { day: "Fri", productivity: 88, efficiency: 80 },
  { day: "Sat", productivity: 75, efficiency: 65 },
];

const initialResourceUtilization = [
  { name: "CPU", value: 70, color: "#3B82F6" },
  { name: "Memory", value: 55, color: "#10B981" },
  { name: "Disk", value: 40, color: "#F59E0B" },
  { name: "Network", value: 60, color: "#8B5CF6" },
];

const quickActions = [
  { id: 1, title: "Add Employee", icon: <FaUserPlus />, color: "from-blue-400 to-blue-600" },
  { id: 2, title: "Create Project", icon: <FaPlus />, color: "from-green-400 to-green-600" },
  { id: 3, title: "Upload Document", icon: <FaFileAlt />, color: "from-purple-400 to-purple-600" },
];

const recentFiles = [
  { id: 1, name: "Employee_Handbook.pdf", date: "2025-09-17" },
  { id: 2, name: "Payroll_Report_Q3.xlsx", date: "2025-09-15" },
  { id: 3, name: "Project_Roadmap.docx", date: "2025-09-12" },
  { id: 4, name: "Training_Schedule.pdf", date: "2025-09-10" },
];

const kpiWidgets = [
  { name: "Productivity", value: 85, color: "#3B82F6" },
  { name: "Efficiency", value: 70, color: "#10B981" },
  { name: "Customer Sat.", value: 90, color: "#F59E0B" },
  { name: "Innovation", value: 65, color: "#8B5CF6" },
];

const events = [
  { id: 1, title: "Team Outing", date: "2025-09-23" },
  { id: 2, title: "Ashish Birthday 🎂", date: "2025-09-25" },
  { id: 3, title: "Payroll Deadline", date: "2025-09-28" },
  { id: 4, title: "Project Demo", date: "2025-09-29" },
];

const leaderboard = [
  { id: 1, name: "Ashish", points: 120, medal: "gold" },
  { id: 2, name: "Priya", points: 110, medal: "silver" },
  { id: 3, name: "Ravi", points: 95, medal: "bronze" },
  { id: 4, name: "Neha", points: 80, medal: "none" },
  { id: 5, name: "Simran", points: 75, medal: "none" },
  { id: 6, name: "Amit", points: 65, medal: "none" },
];
// =================== Motion Variants =================== //
const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, type: "spring", stiffness: 100 } }),
  hover: { scale: 1.05, boxShadow: "0px 15px 25px rgba(0,0,0,0.15)" }
};

const Dashboard = () => {
  const [tasksBoard, setTasksBoard] = useState(initialTasks);
  const [collapsedCols, setCollapsedCols] = useState({});
  const [resourceUtilization, setResourceUtilization] = useState(initialResourceUtilization);
  const [actions, setActions] = useState(quickActions);

  const onDragEndTasks = (result) => { /* same as original */ };
  const onDragEndActions = (result) => { /* same as original */ };
  const toggleCollapse = (colId) => setCollapsedCols(prev => ({ ...prev, [colId]: !prev[colId] }));

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-700";
      case "Medium": return "bg-yellow-100 text-yellow-700";
      case "Low": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const handleQuickAction = (action) => {
  switch (action.id) {
    case "createTask":
      toast.success("✨ New task created successfully!");
      break;
    case "sendAlert":
      toast("📢 System alert broadcasted!", { icon: "🚨" });
      break;
    case "toggleTheme":
      document.documentElement.classList.toggle("dark");
      toast.success("🌗 Theme toggled!");
      break;
    case "refreshData":
      toast.loading("🔄 Refreshing data...");
      setTimeout(() => toast.success("✅ Data refreshed"), 2000);
      break;
    case "inviteUser":
      toast.success("👥 Invite link sent!");
      break;
    default:
      toast.error("⚡ Unknown action");
  }
};

  return (
    <div className="flex h-screen bg-gradient-to-r from-gray-100 via-blue-50 to-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto">

        {/* =================== Project Cards (Ultra Premium) =================== */}
{projects.map((project, i) => (
  <motion.div
    key={project.id}
    custom={i}
    variants={cardVariant}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.03, rotate: 0.5, boxShadow: "0px 12px 30px rgba(0,0,0,0.2)" }}
    className="relative bg-gradient-to-br from-blue-100/70 to-blue-300/70 dark:from-gray-800/70 dark:to-gray-900/70 backdrop-blur-lg rounded-2xl p-5 shadow-xl flex flex-col cursor-pointer transition-all"
  >
    {/* Top Section: Project name + status */}
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">{project.name}</h2>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full shadow 
          ${project.status === "On Track" ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" : ""}
          ${project.status === "Delayed" ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 animate-pulse" : ""}
          ${project.status === "At Risk" ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300" : ""}
        `}
      >
        {project.status}
      </span>
    </div>

    {/* Owner */}
    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
      Owner: <span className="font-medium">{project.owner}</span>
    </p>

    {/* Progress Bar */}
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 overflow-hidden relative">
      <motion.div
        className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-green-400"
        initial={{ width: 0 }}
        animate={{ width: `${project.progress}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      {/* Shimmer effect overlay */}
      <motion.div
        className="absolute top-0 left-0 h-2 w-1/3 bg-white/30 blur-sm"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
    </div>
    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
      <CountUp end={project.progress} duration={1.5} />% Complete
    </p>

    {/* Sparkline Chart */}
    <div style={{ width: "100%", height: 60 }}>
      <ResponsiveContainer>
        <LineChart data={project.sparkline.map((val, i) => ({ i, val }))}>
          <defs>
            <linearGradient id={`sparkGradient-${project.id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={1} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={1} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="val"
            stroke={`url(#sparkGradient-${project.id})`}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: "rgba(0,0,0,0.7)", borderRadius: "8px", color: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Footer with metadata */}
    <div className="mt-3 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
      <span>Last Updated: {new Date().toLocaleDateString()}</span>
      <span>Team: {project.teamSize} members</span>
    </div>
  </motion.div>
))}
{/* =================== Project Cards (Ultra Premium) =================== */}
{projects.map((project, i) => (
  <motion.div
    key={project.id}
    custom={i}
    variants={cardVariant}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.03, rotate: 0.5, boxShadow: "0px 12px 30px rgba(0,0,0,0.2)" }}
    className="relative bg-gradient-to-br from-blue-100/70 to-blue-300/70 dark:from-gray-800/70 dark:to-gray-900/70 backdrop-blur-lg rounded-2xl p-5 shadow-xl flex flex-col cursor-pointer transition-all"
  >
    {/* Top Section: Project name + status */}
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">{project.name}</h2>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full shadow 
          ${project.status === "On Track" ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" : ""}
          ${project.status === "Delayed" ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 animate-pulse" : ""}
          ${project.status === "At Risk" ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300" : ""}
        `}
      >
        {project.status}
      </span>
    </div>

    {/* Owner */}
    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
      Owner: <span className="font-medium">{project.owner}</span>
    </p>

    {/* Progress Bar */}
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 overflow-hidden relative">
      <motion.div
        className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-green-400"
        initial={{ width: 0 }}
        animate={{ width: `${project.progress}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      {/* Shimmer effect overlay */}
      <motion.div
        className="absolute top-0 left-0 h-2 w-1/3 bg-white/30 blur-sm"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
    </div>
    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
      <CountUp end={project.progress} duration={1.5} />% Complete
    </p>

    {/* Sparkline Chart */}
    <div style={{ width: "100%", height: 60 }}>
      <ResponsiveContainer>
        <LineChart data={project.sparkline.map((val, i) => ({ i, val }))}>
          <defs>
            <linearGradient id={`sparkGradient-${project.id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={1} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={1} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="val"
            stroke={`url(#sparkGradient-${project.id})`}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: "rgba(0,0,0,0.7)", borderRadius: "8px", color: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Footer with metadata */}
    <div className="mt-3 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
      <span>Last Updated: {new Date().toLocaleDateString()}</span>
      <span>Team: {project.teamSize} members</span>
    </div>
  </motion.div>
))}
{/* =================== Project Cards (Ultra Premium) =================== */}
{projects.map((project, i) => (
  <motion.div
    key={project.id}
    custom={i}
    variants={cardVariant}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.03, rotate: 0.5, boxShadow: "0px 12px 30px rgba(0,0,0,0.2)" }}
    className="relative bg-gradient-to-br from-blue-100/70 to-blue-300/70 dark:from-gray-800/70 dark:to-gray-900/70 backdrop-blur-lg rounded-2xl p-5 shadow-xl flex flex-col cursor-pointer transition-all"
  >
    {/* Top Section: Project name + status */}
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">{project.name}</h2>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full shadow 
          ${project.status === "On Track" ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" : ""}
          ${project.status === "Delayed" ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 animate-pulse" : ""}
          ${project.status === "At Risk" ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300" : ""}
        `}
      >
        {project.status}
      </span>
    </div>

    {/* Owner */}
    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
      Owner: <span className="font-medium">{project.owner}</span>
    </p>

    {/* Progress Bar */}
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 overflow-hidden relative">
      <motion.div
        className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-green-400"
        initial={{ width: 0 }}
        animate={{ width: `${project.progress}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      {/* Shimmer effect overlay */}
      <motion.div
        className="absolute top-0 left-0 h-2 w-1/3 bg-white/30 blur-sm"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
    </div>
    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
      <CountUp end={project.progress} duration={1.5} />% Complete
    </p>

    {/* Sparkline Chart */}
    <div style={{ width: "100%", height: 60 }}>
      <ResponsiveContainer>
        <LineChart data={project.sparkline.map((val, i) => ({ i, val }))}>
          <defs>
            <linearGradient id={`sparkGradient-${project.id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={1} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={1} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="val"
            stroke={`url(#sparkGradient-${project.id})`}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: "rgba(0,0,0,0.7)", borderRadius: "8px", color: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Footer with metadata */}
    <div className="mt-3 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
      <span>Last Updated: {new Date().toLocaleDateString()}</span>
      <span>Team: {project.teamSize} members</span>
    </div>
  </motion.div>
))}


       {/* =================== Task Board (Ultra Premium) =================== */}
<div className="col-span-1 md:col-span-2 lg:col-span-3">
  <h2 className="text-2xl font-bold mb-5 text-black-900 dark:text-black-100 flex items-center gap-2">
    🗂️ Task Board
  </h2>


  <DragDropContext onDragEnd={onDragEndTasks}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.entries(tasksBoard).map(([colId, tasks]) => (
        <Droppable droppableId={colId} key={colId}>
          {(provided, snapshot) => (
            <motion.div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`rounded-2xl p-4 shadow-xl backdrop-blur-lg transition-all 
                ${snapshot.isDraggingOver ? "bg-blue-100/80 dark:bg-blue-900/40" : "bg-white/70 dark:bg-gray-800/70"}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Column Header */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold capitalize text-gray-700 dark:text-gray-200">
                  {colId}
                </h3>
                <button
                  onClick={() => toggleCollapse(colId)}
                  className="text-gray-500 dark:text-gray-300 hover:text-blue-500 transition"
                >
                  {collapsedCols[colId] ? <FaChevronDown /> : <FaChevronUp />}
                </button>
              </div>

              {/* Column Progress */}
              {!collapsedCols[colId] && (
                <div className="mb-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-2 bg-gradient-to-r from-blue-500 to-green-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${(tasks.filter(t => t.status === "done").length / tasks.length) * 100 || 0}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {tasks.filter(t => t.status === "done").length}/{tasks.length} Completed
                  </p>
                </div>
              )}

              {/* Tasks */}
              {!collapsedCols[colId] && (
                <>
                  {tasks.map((task, index) => (
                    <Draggable draggableId={task.id} index={index} key={task.id}>
                      {(provided, snapshot) => (
                        <motion.div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`p-4 mb-4 rounded-xl shadow-md transition-all cursor-pointer
                            ${snapshot.isDragging ? "bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900 scale-[1.02]" : "bg-gray-50 dark:bg-gray-700"}`}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          whileHover={{ scale: 1.03, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          {/* Task Title */}
                          <p className="font-semibold text-gray-800 dark:text-gray-100">{task.title}</p>

                          {/* Priority + Due Date */}
                          <div className="flex justify-between items-center mt-2 text-xs">
                            <span
                              className={`px-2 py-1 rounded-full font-medium
                                ${getPriorityColor(task.priority)}`}
                            >
                              {task.priority}
                            </span>
                            <span className="text-gray-500 dark:text-gray-400">📅 {task.due}</span>
                          </div>

                          {/* Tag + Assignee */}
                          <div className="flex justify-between items-center mt-2">
                            <span className="inline-block text-xs font-medium px-2 py-1 rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300">
                              #{task.tag}
                            </span>
                            {task.assignee && (
                              <div className="flex items-center">
                                <img
                                  src={task.assignee.avatar}
                                  alt={task.assignee.name}
                                  className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800"
                                />
                                <span className="ml-2 text-xs text-gray-600 dark:text-gray-300">
                                  {task.assignee.name}
                                </span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </>
              )}
            </motion.div>
          )}
        </Droppable>
      ))}
    </div>
  </DragDropContext>
</div>

         {/* =================== Quick Actions + KPI Widgets (Premium Dynamic) =================== */}
<div className="col-span-1 md:col-span-3 space-y-6">

 {/* =================== Quick Actions =================== */}
<motion.div 
  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-gray-100">
    <FaBullhorn className="text-yellow-500" /> Quick Actions
  </h2>

  <DragDropContext onDragEnd={onDragEndActions}>
    <Droppable droppableId="quickActions" direction="horizontal">
      {(provided) => (
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          ref={provided.innerRef}
          {...provided.droppableProps}
        >
          {actions.map((action, i) => (
            <Draggable draggableId={String(action.id)} index={i} key={action.id}>
              {(provided) => (
                <motion.button
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  key={action.id}
                  whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0,0,0,0.2)" }}
                  whileTap={{ scale: 0.9 }}
                  className={`flex flex-col items-center justify-center p-5 rounded-xl text-white font-semibold shadow-lg cursor-pointer transition bg-gradient-to-r ${action.color}`}
                  onClick={() => handleQuickAction(action)}
                >
                  <motion.div
                    whileHover={{ rotate: 12 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    className="text-2xl"
                  >
                    {action.icon}
                  </motion.div>
                  <span className="mt-2 text-sm">{action.title}</span>
                </motion.button>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  </DragDropContext>
</motion.div>

  {/* KPI Widgets */}
  <motion.div 
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
  >
    {kpiWidgets.map((kpi, i) => (
      <motion.div
        key={kpi.name}
        custom={i}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        whileHover={{ scale: 1.05, rotate: -1 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center cursor-pointer group"
      >
        <h3 className="text-sm text-gray-600 dark:text-gray-300">{kpi.name}</h3>
        <div className="relative w-24 h-24 mt-4">
          <CircularProgressbar
            value={kpi.value}
            text={`${kpi.value}%`}
            styles={buildStyles({
              pathColor: kpi.color,
              textColor: "#111827",
              trailColor: "#E5E7EB",
            })}
          />
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition" style={{ background: kpi.color }}></div>
        </div>
        <p className="mt-2 text-gray-700 dark:text-gray-200 text-sm">
          <CountUp end={kpi.value} duration={1.5} />%
        </p>
      </motion.div>
    ))}
  </motion.div>
</div>

          {/* =================== Leaderboard, Events, Recent Files, Activity Feed =================== */}
<div className="col-span-1 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
  {["Leaderboard", "Events", "Recent Files", "Activity Feed"].map((section, i) => (
    <motion.div
      key={section}
      custom={i}
      variants={cardVariant}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xl hover:shadow-2xl transition flex flex-col"
    >
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100">
        {section === "Leaderboard" && <FaMedal className="text-yellow-400" />}
        {section === "Events" && <FaCalendarAlt className="text-blue-400" />}
        {section === "Recent Files" && <FaFileAlt className="text-purple-400" />}
        {section === "Activity Feed" && <FaUsers className="text-green-400" />}
        {section}
      </h2>
      <div className="flex-1 overflow-y-auto max-h-60">
        {section === "Leaderboard" && (
          <ul>
            {leaderboard.map(user => (
              <motion.li 
                key={user.id} 
                className="flex justify-between items-center border-b py-2 last:border-none px-2 rounded hover:bg-yellow-50 dark:hover:bg-yellow-900 transition cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <span className="font-medium text-gray-700 dark:text-gray-200">{user.name}</span>
                <span className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100">
                  <CountUp end={user.points} duration={1.5} /> pts
                  {user.medal !== "none" && (
                    <FaMedal className={`${
                      user.medal === "gold" ? "text-yellow-500" :
                      user.medal === "silver" ? "text-gray-400" :
                      "text-orange-500"
                    }`} />
                  )}
                </span>
              </motion.li>
            ))}
          </ul>
        )}
        {section === "Events" && (
          <ul>{events.map(event => (
            <motion.li key={event.id} className="flex justify-between items-center border-b py-2 last:border-none px-2 rounded hover:bg-blue-50 dark:hover:bg-blue-900 transition cursor-pointer" whileHover={{ scale: 1.02 }}>
              <span className="font-medium text-gray-700 dark:text-gray-200">{event.title}</span>
              <span className="text-gray-500 text-sm">{event.date}</span>
            </motion.li>
          ))}</ul>
        )}
        {section === "Recent Files" && (
          <ul>{recentFiles.map(file => (
            <motion.li key={file.id} className="flex justify-between items-center border-b py-2 last:border-none px-2 rounded hover:bg-purple-50 dark:hover:bg-purple-900 transition cursor-pointer" whileHover={{ scale: 1.02 }}>
              <span className="font-medium text-gray-700 dark:text-gray-200">{file.name}</span>
              <span className="text-gray-500 text-sm">{file.date}</span>
            </motion.li>
          ))}</ul>
        )}
        {section === "Activity Feed" && (
          <ul>{activityFeed.map(item => (
            <motion.li key={item.id} className="border-b py-2 last:border-none px-2 rounded hover:bg-green-50 dark:hover:bg-green-900 transition cursor-pointer" whileHover={{ scale: 1.02 }}>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{item.time}</span> - <span className="text-gray-700 dark:text-gray-200">{item.activity}</span>
            </motion.li>
          ))}</ul>
        )}
      </div>
    </motion.div>
  ))}
</div>


        </div>
      </div>
    </div>
  );
};

export default Dashboard;