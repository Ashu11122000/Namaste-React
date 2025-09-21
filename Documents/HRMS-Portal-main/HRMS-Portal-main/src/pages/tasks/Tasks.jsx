import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  CheckCircle2,
  Clock,
  Trash2,
  X,
  User
} from "lucide-react";

import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";

const Tasks = () => {
  const sampleEmployees = [
    "John Doe",
    "Jane Smith",
    "Alice Johnson",
    "Bob Brown",
    "Charlie Davis",
    "Emily White",
  ];

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignee, setAssignee] = useState(sampleEmployees[0]);
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const defaultTasks = [
      { id: 1, title: "Submit Employee Attendance", status: "pending", dueDate: "2025-09-25", priority: "High", assignee: "John Doe" },
      { id: 2, title: "Approve Leave Requests", status: "completed", dueDate: "2025-09-22", priority: "Medium", assignee: "Jane Smith" },
      { id: 3, title: "Upload HR Policy Document", status: "pending", dueDate: "2025-09-28", priority: "Low", assignee: "Alice Johnson" },
      { id: 4, title: "Organize Team Meeting", status: "pending", dueDate: "2025-09-21", priority: "Medium", assignee: "Bob Brown" },
      { id: 5, title: "Update Payroll Records", status: "completed", dueDate: "2025-09-23", priority: "High", assignee: "John Doe" },
      { id: 6, title: "Review Employee Feedback", status: "pending", dueDate: "2025-09-26", priority: "Low", assignee: "Alice Johnson" },
      { id: 7, title: "Conduct Training Session", status: "pending", dueDate: "2025-09-29", priority: "High", assignee: "Jane Smith" },
    ];
    setTasks(defaultTasks);
  }, []);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now(), title: newTask, status: "pending", dueDate, priority, assignee },
      ]);
      setNewTask("");
      setDueDate("");
      setPriority("Medium");
      setAssignee(sampleEmployees[0]);
      setIsModalOpen(false);
    }
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "pending" ? "completed" : "pending" } : t));
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    if (filter === "due-today") return tasks.filter(t => new Date(t.dueDate).toDateString() === new Date().toDateString());
    return tasks.filter(t => t.status === filter || t.priority === filter || t.assignee === filter);
  }, [tasks, filter]);

  const isDueSoon = (due) => {
    if (!due) return false;
    const today = new Date();
    const dueDateObj = new Date(due);
    const diffDays = (dueDateObj - today) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 3;
  };

  useEffect(() => {
    if (!isModalOpen) setAssignee(sampleEmployees[0]);
  }, [isModalOpen]);

  return (
    <div className="flex bg-gray-900 min-h-screen overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 animate-gradient-x opacity-20 pointer-events-none z-0"></div>

      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header />

        {/* Main Panels */}
        <div className="flex flex-col md:flex-row flex-1 gap-6 p-6 md:p-10 overflow-hidden">

          {/* Left Panel */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">

            {/* Upcoming Deadlines */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 relative overflow-hidden border border-white/20">
              <span className="absolute inset-0 pointer-events-none">
                <span className="absolute w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-floating-shine"></span>
              </span>
              <h2 className="text-xl font-bold text-white mb-4">📅 Upcoming Deadlines</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tasks.filter(t=>t.status==="pending")
                  .sort((a,b)=>new Date(a.dueDate)-new Date(b.dueDate))
                  .slice(0,6)
                  .map(task => {
                    const diffDays = Math.max(Math.ceil((new Date(task.dueDate)-new Date())/(1000*60*60*24)),0);
                    return (
                      <motion.div key={task.id} layout initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.3}} className={`p-4 rounded-2xl shadow-md border flex flex-col gap-2 transition-all ${isDueSoon(task.dueDate)?"border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-pulse":"border-gray-200 hover:shadow-xl"} bg-white/20 backdrop-blur-sm`}>
                        <span className="text-sm text-gray-300">Due: {task.dueDate} ({diffDays} days left)</span>
                        <span className="text-white font-medium">{task.title}</span>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-xl ${task.priority==="High"?"bg-red-100 text-red-600":task.priority==="Medium"?"bg-yellow-100 text-yellow-600":"bg-green-100 text-green-600"}`}>{task.priority}</span>
                      </motion.div>
                    );
                })}
              </div>
            </div>

            {/* Weekly Completion */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-6 flex flex-col overflow-hidden border border-white/20">
              <span className="absolute inset-0 pointer-events-none">
                <span className="absolute w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-floating-shine"></span>
              </span>
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
                📈 Weekly Completion
                <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-200 font-semibold">
                  Live
                </span>
              </h2>
              <div className="flex items-end gap-6 h-56 justify-between relative">
                {[3, 5, 2, 6, 4, 7, 1].map((val, idx) => (
                  <div key={idx} className="relative flex-1 flex flex-col justify-end items-center cursor-pointer group">
                    <motion.div
                      className="w-10 rounded-t-2xl bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-400 shadow-xl"
                      initial={{ height: 0 }}
                      animate={{ height: `${val * 28}px` }}
                      transition={{ duration: 0.9, delay: idx * 0.15, type: "spring", stiffness: 100 }}
                    />
                    <motion.div
                      className="absolute bottom-0 w-10 rounded-t-2xl pointer-events-none bg-pink-400 opacity-30 blur-xl"
                      style={{ height: `${val * 28}px` }}
                      animate={{ opacity: [0.2, 0.5, 0.2] }}
                      transition={{ repeat: Infinity, duration: 2, delay: idx * 0.2 }}
                    />
                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition bg-gray-900 text-white text-xs font-medium px-2 py-1 rounded-md shadow-lg">
                      {val} Tasks
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-5 text-sm font-semibold text-gray-300 px-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                  <span key={i} className="hover:text-indigo-300 transition-colors">{day}</span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">

            {/* Team Workload */}
            <div className="bg-gradient-to-br from-indigo-700/10 to-purple-700/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/30 relative overflow-hidden">
              <span className="absolute inset-0 pointer-events-none">
                <span className="absolute w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-floating-shine"></span>
              </span>
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
                👥 Team Workload
                <span className="text-sm font-medium text-indigo-200 bg-indigo-500/20 px-2 py-0.5 rounded-full">
                  {sampleEmployees.length} Members
                </span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sampleEmployees.map((emp) => {
                  const empTasks = tasks.filter((t) => t.assignee === emp);
                  const empPending = empTasks.filter((t) => t.status === "pending").length;
                  const empCompleted = empTasks.filter((t) => t.status === "completed").length;
                  const total = empTasks.length;

                  return (
                    <motion.div
                      key={emp}
                      layout
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="bg-white/10 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl flex flex-col gap-3 relative overflow-hidden"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                          <User size={20} />
                        </div>
                        <span className="font-semibold text-white">{emp}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-center mt-2">
                        <div className="flex flex-col items-center bg-indigo-800/30 rounded-lg py-2">
                          <span className="text-indigo-200 font-bold text-lg">{empPending}</span>
                          <span className="text-xs text-gray-300">Pending</span>
                        </div>
                        <div className="flex flex-col items-center bg-green-800/30 rounded-lg py-2">
                          <span className="text-green-300 font-bold text-lg">{empCompleted}</span>
                          <span className="text-xs text-gray-300">Completed</span>
                        </div>
                        <div className="flex flex-col items-center bg-gray-800/30 rounded-lg py-2">
                          <span className="text-gray-200 font-bold text-lg">{total}</span>
                          <span className="text-xs text-gray-300">Total</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Priority Breakdown */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/20 relative overflow-hidden">
              <span className="absolute inset-0 pointer-events-none">
                <span className="absolute w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-floating-shine"></span>
              </span>
              <h2 className="text-xl font-bold text-white mb-4">📊 Priority Breakdown</h2>
              <div className="flex flex-col gap-3">
                {["High","Medium","Low"].map(level=>{
                  const count = tasks.filter(t=>t.priority===level).length;
                  const total = tasks.length || 1;
                  const widthPercent = (count/total)*100;
                  const color = level==="High"?"bg-red-500":level==="Medium"?"bg-yellow-500":"bg-green-500";
                  return (
                    <div key={level} className="flex items-center gap-2">
                      <span className="w-16 text-sm text-gray-200">{level}</span>
                      <div className="flex-1 h-4 bg-gray-200/20 rounded-full">
                        <motion.div layout className={`${color} h-4 rounded-full`} initial={{width:0}} animate={{width:`${widthPercent}%`}} transition={{duration:1}}/>
                      </div>
                      <span className="w-10 text-sm text-gray-200">{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/20 relative overflow-hidden">
              <span className="absolute inset-0 pointer-events-none">
                <span className="absolute w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-floating-shine"></span>
              </span>
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
                📝 Recent Activity
                <span className="text-sm font-medium text-indigo-200 bg-indigo-500/20 px-2 py-0.5 rounded-full">
                  {tasks.length} Total
                </span>
              </h2>
              <div className="flex flex-col gap-4 max-h-72 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-transparent">
                {tasks.slice(-5).reverse().map((task, i) => {
                  const statusColors =
                    task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700";
                  const statusLabel =
                    task.status === "completed" ? "Completed" : "Pending";

                  const formattedDate = new Date(task.dueDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });

                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex justify-between items-center bg-white/20 hover:bg-white/30 rounded-xl shadow-sm border border-gray-200 px-4 py-3 transition-all duration-200"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium text-white">{task.title}</span>
                        <span className="text-xs text-gray-300">Assigned to {task.assignee}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors}`}>
                          {statusLabel}
                        </span>
                        <span className="text-xs text-gray-400">{formattedDate}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Task List */}
        <div className="p-6 md:p-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            🗂 Task List
            <span className="text-sm font-medium text-gray-300">
              ({filteredTasks.length} tasks)
            </span>
          </h2>

          <div className="grid gap-5">
            {filteredTasks.length === 0 ? (
              <p className="text-gray-400 text-center italic">
                No tasks found.
              </p>
            ) : (
              filteredTasks.map((task) => {
                const dueSoon = isDueSoon(task.dueDate);
                const daysLeft = task.dueDate
                  ? Math.ceil(
                      (new Date(task.dueDate) - new Date()) /
                        (1000 * 60 * 60 * 24)
                    )
                  : null;

                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ scale: 1.01 }}
                    className={`relative flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl shadow-lg border 
                      ${
                        task.status === "completed"
                          ? "bg-gradient-to-r from-green-800/20 to-green-700/10 border-green-400"
                          : "bg-white/10 backdrop-blur-md border-gray-200 hover:shadow-xl"
                      }
                      ${dueSoon ? "border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.4)]" : ""}
                    `}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {task.status === "completed" ? (
                        <CheckCircle2 className="text-green-400 shrink-0" size={26} />
                      ) : (
                        <Clock className="text-yellow-400 shrink-0" size={26} />
                      )}

                      <div className="flex flex-col gap-1">
                        <span
                          className={`text-lg font-semibold ${
                            task.status === "completed"
                              ? "line-through text-gray-400"
                              : "text-white"
                          }`}
                        >
                          {task.title}
                        </span>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="text-gray-300">
                            📅 Due:{" "}
                            <span
                              className={`font-medium ${
                                dueSoon ? "text-red-400" : "text-gray-200"
                              }`}
                            >
                              {task.dueDate || "-"}
                            </span>
                          </span>

                          {daysLeft !== null && daysLeft >= 0 && (
                            <div className="w-28 bg-gray-200/20 rounded-full h-2 overflow-hidden">
                              <div
                                className={`h-2 rounded-full ${
                                  daysLeft <= 1
                                    ? "bg-red-500"
                                    : daysLeft <= 3
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                                }`}
                                style={{
                                  width: `${Math.max(
                                    10,
                                    100 - daysLeft * 10
                                  )}%`,
                                }}
                              ></div>
                            </div>
                          )}

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide 
                              ${
                                task.priority === "High"
                                  ? "bg-red-100 text-red-600"
                                  : task.priority === "Medium"
                                  ? "bg-yellow-100 text-yellow-600"
                                  : "bg-green-100 text-green-600"
                              }
                            `}
                          >
                            {task.priority}
                          </span>

                          <span className="flex items-center gap-2 text-gray-300">
                            <span className="w-7 h-7 flex items-center justify-center rounded-full bg-indigo-800 text-indigo-200 font-semibold text-xs">
                              {task.assignee
                                ? task.assignee.charAt(0).toUpperCase()
                                : "U"}
                            </span>
                            {task.assignee}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4 md:mt-0">
                      <button
                        onClick={() => toggleTaskStatus(task.id)}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition"
                      >
                        {task.status === "completed" ? "Undo" : "Complete"}
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 rounded-full text-red-500 hover:bg-red-100 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        {/* FAB */}
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={()=>setIsModalOpen(true)} className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-5 shadow-lg z-50">
          <Plus size={28}/>
        </motion.button>

        {/* Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
              <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className="bg-white rounded-2xl shadow-lg p-6 w-[90%] max-w-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Add New Task</h2>
                  <button onClick={()=>setIsModalOpen(false)}><X size={24}/></button>
                </div>
                <div className="flex flex-col gap-3">
                  <input type="text" placeholder="Task title" value={newTask} onChange={e=>setNewTask(e.target.value)} className="border px-3 py-2 rounded-xl outline-none"/>
                  <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="border px-3 py-2 rounded-xl outline-none"/>
                  <select value={priority} onChange={e=>setPriority(e.target.value)} className="border px-3 py-2 rounded-xl outline-none">
                    <option>High</option><option>Medium</option><option>Low</option>
                  </select>
                  <select value={assignee} onChange={e=>setAssignee(e.target.value)} className="border px-3 py-2 rounded-xl outline-none">
                    {sampleEmployees.map(emp=><option key={emp}>{emp}</option>)}
                  </select>
                  <button onClick={addTask} className="bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition">Add Task</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Tasks;
