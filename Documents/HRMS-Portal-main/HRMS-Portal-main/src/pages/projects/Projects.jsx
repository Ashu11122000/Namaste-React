import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Save,
  X,
  Search,
  Trash2,
  FileText,
  CheckCircle,
  Activity,
  BarChart2,
  AlertTriangle,
} from "lucide-react";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";
import toast, { Toaster } from "react-hot-toast";
import { saveAs } from "file-saver";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

// Static data
const statuses = ["Active", "Completed", "Pending"];
const priorities = ["High", "Medium", "Low"];
const employees = ["Ashish Sharma", "John Doe", "Jane Smith", "Alice", "Bob", "Charlie", "David"];
const tasksSample = [
  { id: 1, title: "Design Mockups", project: "Website Redesign", assigned: "Alice", status: "Pending", priority: "High" },
  { id: 2, title: "Database Migration", project: "Data Migration", assigned: "John Doe", status: "Active", priority: "Medium" },
  { id: 3, title: "User Testing", project: "Mobile App Development", assigned: "Charlie", status: "Pending", priority: "High" },
  { id: 4, title: "Budget Approval", project: "HRMS Portal", assigned: "Ashish Sharma", status: "Completed", priority: "High" },
];

const Projects = () => {
  const [projects, setProjects] = useState([
    { id: 1, name: "HRMS Portal", manager: "Ashish Sharma", team: ["John Doe", "Jane Smith"], status: "Active", priority: "High", startDate: "2025-09-01", endDate: "2025-12-01", budget: 10000 },
    { id: 2, name: "Website Redesign", manager: "John Doe", team: ["Alice", "Bob"], status: "Pending", priority: "Medium", startDate: "2025-09-15", endDate: "2025-11-15", budget: 5000 },
    { id: 3, name: "Mobile App Development", manager: "Jane Smith", team: ["Charlie", "David"], status: "Active", priority: "High", startDate: "2025-08-20", endDate: "2025-12-20", budget: 15000 },
    { id: 4, name: "Marketing Campaign", manager: "Alice", team: ["Bob", "Charlie"], status: "Completed", priority: "Low", startDate: "2025-06-01", endDate: "2025-08-01", budget: 3000 },
    { id: 5, name: "Data Migration", manager: "David", team: ["John Doe", "Alice"], status: "Pending", priority: "Medium", startDate: "2025-10-01", endDate: "2025-12-15", budget: 8000 },
  ]);

  const [tasks, setTasks] = useState(tasksSample);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [activities, setActivities] = useState([
    { id: 1, action: "Created project HRMS Portal", timestamp: new Date("2025-09-01T10:00") },
    { id: 2, action: "Updated Website Redesign status to Pending", timestamp: new Date("2025-09-15T14:30") },
    { id: 3, action: "Marked Mobile App Development as Active", timestamp: new Date("2025-08-20T09:00") },
  ]);

  // Analytics summary
  const analytics = useMemo(() => {
    const total = projects.length;
    const active = projects.filter((p) => p.status === "Active").length;
    const completed = projects.filter((p) => p.status === "Completed").length;
    const pending = projects.filter((p) => p.status === "Pending").length;
    const high = projects.filter((p) => p.priority === "High").length;
    const medium = projects.filter((p) => p.priority === "Medium").length;
    const low = projects.filter((p) => p.priority === "Low").length;
    const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
    return { total, active, completed, pending, high, medium, low, totalBudget };
  }, [projects]);

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "All" || p.status === filterStatus;
    const matchesPriority = filterPriority === "All" || p.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const toggleSelectProject = (id) => {
    if (selectedProjects.includes(id)) setSelectedProjects(selectedProjects.filter((pid) => pid !== id));
    else setSelectedProjects([...selectedProjects, id]);
  };

  const deleteSelectedProjects = () => {
    if (!selectedProjects.length) return toast.error("Select at least one project to delete!");
    setProjects(projects.filter((p) => !selectedProjects.includes(p.id)));
    setSelectedProjects([]);
    toast.success("Selected projects deleted!");
  };

  const markCompleted = () => {
    if (!selectedProjects.length) return toast.error("Select at least one project to mark completed!");
    setProjects(projects.map((p) => (selectedProjects.includes(p.id) ? { ...p, status: "Completed" } : p)));
    setSelectedProjects([]);
    toast.success("Selected projects marked as completed!");
  };

  const exportCSV = () => {
    const headers = ["Project Name", "Manager", "Team", "Status", "Priority", "Start Date", "End Date", "Budget"];
    const rows = projects.map((p) => [p.name, p.manager, p.team.join("|"), p.status, p.priority, p.startDate, p.endDate, p.budget]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "projects.csv");
  };

  // Handle drag-and-drop
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(tasks);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setTasks(items);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster position="top-right" />
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h1 className="text-3xl font-bold text-gray-900">📁 Projects</h1>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() =>
                  setSelectedProject({
                    id: Date.now(),
                    name: "",
                    manager: "",
                    team: [],
                    status: "Pending",
                    priority: "Medium",
                    startDate: "",
                    endDate: "",
                    budget: 0,
                  })
                }
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
              >
                <Plus size={18} /> Add Project
              </button>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
              >
                <FileText size={18} /> Export CSV
              </button>
            </div>
          </div>

          {/* Ultra-Premium Analytics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[
              { title: "Total Projects", value: analytics.total, icon: <BarChart2 size={20} />, color: "bg-indigo-600" },
              { title: "Active Projects", value: analytics.active, icon: <CheckCircle size={20} />, color: "bg-green-600" },
              { title: "Completed Projects", value: analytics.completed, icon: <CheckCircle size={20} />, color: "bg-gray-600" },
              { title: "Pending Projects", value: analytics.pending, icon: <Activity size={20} />, color: "bg-yellow-500" },
            ].map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-4 rounded-2xl shadow flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className={`p-2 rounded-full bg-white/30 ${card.color}`}>{card.icon}</span>
                  <span className="text-2xl font-bold">{card.value}</span>
                </div>
                <p className="text-gray-500 mt-2">{card.title}</p>
                <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-100 rounded-b-2xl">
                  <div
                    className={`h-1 ${card.color} rounded-b-2xl`}
                    style={{ width: `${(card.value / analytics.total) * 100}%` }}
                  ></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity Panel */}
          <div className="bg-white rounded-2xl shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Activity size={20} /> Recent Activity</h2>
            <ul className="space-y-2">
              {activities.map((act) => (
                <li key={act.id} className="flex justify-between items-center border-b border-gray-100 py-2">
                  <span className="text-gray-700">{act.action}</span>
                  <span className="text-gray-400 text-sm">{act.timestamp.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Task List Panel with Drag-and-Drop */}
          <div className="bg-white rounded-2xl shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20} /> Task List</h2>

            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="tasks">
                {(provided) => (
                  <table
                    className="w-full text-left border-collapse"
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3">Task</th>
                        <th className="p-3">Project</th>
                        <th className="p-3">Assigned To</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Priority</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                          {(provided) => (
                            <tr
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="border-b hover:bg-gray-50 transition"
                            >
                              <td className="p-3 font-semibold">{task.title}</td>
                              <td className="p-3">{task.project}</td>
                              <td className="p-3">{task.assigned}</td>
                              <td className="p-3">
                                <span className={`px-2 py-1 rounded-lg text-white text-xs ${
                                  task.status === "Active" ? "bg-green-600" :
                                  task.status === "Pending" ? "bg-yellow-500" :
                                  "bg-gray-500"}`}>
                                  {task.status}
                                </span>
                              </td>
                              <td className="p-3">
                                <span className={`px-2 py-1 rounded-lg text-white text-xs ${
                                  task.priority === "High" ? "bg-red-600" :
                                  task.priority === "Medium" ? "bg-yellow-500" :
                                  "bg-green-600"}`}>
                                  {task.priority}
                                </span>
                              </td>
                            </tr>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </tbody>
                  </table>
                )}
              </Droppable>
            </DragDropContext>
          </div>

          {/* Priority / KPI Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-6 rounded-2xl shadow flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-700">High Priority Projects</h3>
                <AlertTriangle size={18} className="text-red-500"/>
              </div>
              <p className="text-3xl font-bold text-red-600">{analytics.high}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-700">Medium Priority Projects</h3>
              </div>
              <p className="text-3xl font-bold text-yellow-500">{analytics.medium}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-700">Total Budget</h3>
              </div>
              <p className="text-3xl font-bold text-green-600">${analytics.totalBudget}</p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
            <div className="relative w-full md:w-1/3">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-2 w-full md:w-1/2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="All">All Priorities</option>
                {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          {/* Bulk Actions */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={markCompleted}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <CheckCircle size={16} /> Mark Completed
            </button>
            <button
              onClick={deleteSelectedProjects}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>

          {/* Projects Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedProjects.length === projects.length}
                      onChange={() =>
                        setSelectedProjects(
                          selectedProjects.length === projects.length
                            ? []
                            : projects.map((p) => p.id)
                        )
                      }
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </th>
                  <th className="p-4">Project Name</th>
                  <th className="p-4">Manager</th>
                  <th className="p-4">Team Members</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Start - End</th>
                  <th className="p-4">Budget</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((p) => (
                    <motion.tr
                      key={p.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedProjects.includes(p.id)}
                          onChange={() => toggleSelectProject(p.id)}
                          className="w-4 h-4 accent-indigo-600 cursor-pointer"
                        />
                      </td>
                      <td className="p-4 font-semibold">{p.name}</td>
                      <td className="p-4">{p.manager}</td>
                      <td className="p-4">{p.team.join(", ")}</td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded-lg text-white text-xs ${
                            p.status === "Active"
                              ? "bg-green-600"
                              : p.status === "Pending"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded-lg text-white text-xs ${
                            p.priority === "High"
                              ? "bg-red-600"
                              : p.priority === "Medium"
                              ? "bg-yellow-500"
                              : "bg-green-600"
                          }`}
                        >
                          {p.priority}
                        </span>
                      </td>
                      <td className="p-4">{p.startDate} - {p.endDate}</td>
                      <td className="p-4">${p.budget}</td>
                      <td className="p-4">
                        <button
                          onClick={() => setSelectedProject(p)}
                          className="px-3 py-1 text-sm rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                        >
                          Edit
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="p-6 text-center text-gray-500 italic">
                      No projects found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Add/Edit Project Modal */}
          {selectedProject && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-6 w-full max-w-4xl shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    {selectedProject.name || "New Project"}
                  </h2>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <X size={22} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={selectedProject.name}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, name: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <select
                    value={selectedProject.manager}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, manager: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select Manager</option>
                    {employees.map((emp) => (
                      <option key={emp} value={emp}>{emp}</option>
                    ))}
                  </select>
                  <select
                    multiple
                    value={selectedProject.team}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        team: Array.from(e.target.selectedOptions, (o) => o.value),
                      })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {employees.map((emp) => (
                      <option key={emp} value={emp}>{emp}</option>
                    ))}
                  </select>
                  <select
                    value={selectedProject.status}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, status: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <select
                    value={selectedProject.priority}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, priority: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {priorities.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={selectedProject.startDate}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, startDate: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="date"
                    value={selectedProject.endDate}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, endDate: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="number"
                    placeholder="Budget"
                    value={selectedProject.budget}
                    onChange={(e) =>
                      setSelectedProject({ ...selectedProject, budget: e.target.value })
                    }
                    className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setProjects((prev) => {
                        const exists = prev.find((p) => p.id === selectedProject.id);
                        if (exists) {
                          return prev.map((p) =>
                            p.id === selectedProject.id ? selectedProject : p
                          );
                        } else {
                          return [...prev, selectedProject];
                        }
                      });
                      setSelectedProject(null);
                      toast.success("Project saved successfully!");
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <Save size={18} /> Save
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Projects;
