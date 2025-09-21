import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Save, X, Search, Copy, Trash2, FileText } from "lucide-react";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";
import toast, { Toaster } from "react-hot-toast";
import { saveAs } from "file-saver";

// Modules and operations
const modules = ["Employees", "Payroll", "Attendance", "Policies", "Assets", "Tasks"];
const operations = ["Read", "Write", "Delete"];

// Predefined role templates
const roleTemplates = {
  Admin: {
    Employees: ["Read", "Write", "Delete"],
    Payroll: ["Read", "Write", "Delete"],
    Attendance: ["Read", "Write", "Delete"],
    Policies: ["Read", "Write", "Delete"],
    Assets: ["Read", "Write", "Delete"],
    Tasks: ["Read", "Write", "Delete"],
  },
  HR: {
    Employees: ["Read", "Write"],
    Payroll: ["Read"],
    Attendance: ["Read", "Write"],
    Policies: ["Read", "Write"],
    Assets: ["Read"],
    Tasks: ["Read"],
  },
  Employee: {
    Employees: ["Read"],
    Payroll: [],
    Attendance: ["Read"],
    Policies: ["Read"],
    Assets: [],
    Tasks: ["Read"],
  },
};

const RoleAccessManager = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Admin",
      department: "All",
      description: "Full access",
      hierarchy: "Top",
      dataScope: "All",
      lastModified: new Date(),
      permissions: { ...roleTemplates.Admin },
    },
    {
      id: 2,
      name: "HR",
      department: "HR",
      description: "HR role",
      hierarchy: "Middle",
      dataScope: "Team",
      lastModified: new Date(),
      permissions: { ...roleTemplates.HR },
    },
    {
      id: 3,
      name: "Employee",
      department: "General",
      description: "Basic employee access",
      hierarchy: "Bottom",
      dataScope: "Self",
      lastModified: new Date(),
      permissions: { ...roleTemplates.Employee },
    },
  ]);

  const [selectedRole, setSelectedRole] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModule, setFilterModule] = useState("All");
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [activeTab, setActiveTab] = useState("All Modules");

  // Toggle individual permission
  const togglePermission = (roleId, module, operation) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === roleId
          ? {
              ...role,
              permissions: {
                ...role.permissions,
                [module]: role.permissions[module]?.includes(operation)
                  ? role.permissions[module].filter((op) => op !== operation)
                  : [...(role.permissions[module] || []), operation],
              },
              lastModified: new Date(),
            }
          : role
      )
    );
  };

  // Bulk select roles
  const toggleSelectRole = (roleId) => {
    if (selectedRoles.includes(roleId)) {
      setSelectedRoles(selectedRoles.filter((id) => id !== roleId));
    } else {
      setSelectedRoles([...selectedRoles, roleId]);
    }
  };

  // Bulk reset permissions
  const resetPermissions = () => {
    if (selectedRoles.length === 0) {
      toast.error("Select at least one role to reset!");
      return;
    }
    setRoles((prev) =>
      prev.map((role) =>
        selectedRoles.includes(role.id)
          ? { ...role, permissions: {}, lastModified: new Date() }
          : role
      )
    );
    toast.success("Permissions reset successfully!");
    setSelectedRoles([]);
  };

  // Copy permissions from one role to others
  const copyPermissions = (sourceRole) => {
    if (selectedRoles.length === 0) {
      toast.error("Select at least one role to copy permissions!");
      return;
    }
    setRoles((prev) =>
      prev.map((role) =>
        selectedRoles.includes(role.id)
          ? {
              ...role,
              permissions: { ...sourceRole.permissions },
              lastModified: new Date(),
            }
          : role
      )
    );
    toast.success("Permissions copied successfully!");
    setSelectedRoles([]);
  };

  // Export roles as CSV
  const exportCSV = () => {
    const headers = [
      "Role Name",
      "Department",
      "Hierarchy",
      "Data Scope",
      ...modules.map((m) => `${m}-Permissions`),
    ];
    const rows = roles.map((r) => [
      r.name,
      r.department,
      r.hierarchy,
      r.dataScope,
      ...modules.map((m) => r.permissions[m]?.join("|") || ""),
    ]);
    const csvContent =
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "roles_permissions.csv");
  };

  // Filtered roles
  const filteredRoles = roles.filter((role) => {
    const matchesSearch = role.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    if (filterModule === "All") return matchesSearch;
    return matchesSearch && role.permissions[filterModule]?.length > 0;
  });

  // Calculate Permission Summary
  const permissionSummary = modules.map((mod) => {
    const rolesWithAccess = roles.filter((r) => r.permissions[mod]?.length > 0)
      .length;
    const coverage = roles.length ? (rolesWithAccess / roles.length) * 100 : 0;
    return { module: mod, coverage };
  });

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster position="top-right" />
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h1 className="text-3xl font-bold text-gray-900">🔐 Role Manager</h1>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() =>
                  setSelectedRole({
                    id: Date.now(),
                    name: "New Role",
                    description: "",
                    department: "",
                    hierarchy: "Bottom",
                    dataScope: "Self",
                    permissions: {},
                    lastModified: new Date(),
                  })
                }
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
              >
                <Plus size={18} /> Add Role
              </button>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
              >
                <FileText size={18} /> Export CSV
              </button>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full md:w-1/3">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <select
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
              className="w-full md:w-1/4 px-3 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="All">All Modules</option>
              {modules.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>
          </div>

          {/* Bulk Actions */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={resetPermissions}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
            >
              <Trash2 size={16} /> Reset Permissions
            </button>
            {selectedRoles.length > 0 && (
              <button
                onClick={() => copyPermissions(selectedRole || roles[0])}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Copy size={16} /> Copy Permissions
              </button>
            )}
          </div>

          {/* Permission Summary Dashboard */}
          <div className="bg-white/40 backdrop-blur-lg rounded-3xl shadow-xl p-6 mb-6 border border-white/20">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📊 Permission Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {permissionSummary.map((item) => (
                <div key={item.module} className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-gray-700">{item.module}</span>
                  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.coverage}%` }}
                      transition={{ duration: 1.2, type: "spring" }}
                      className="h-4 rounded-full bg-indigo-500"
                    />
                  </div>
                  <span className="text-xs text-gray-500">{Math.round(item.coverage)}% Roles Covered</span>
                </div>
              ))}
            </div>
          </div>

          {/* Roles Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedRoles.length === roles.length}
                      onChange={() =>
                        setSelectedRoles(
                          selectedRoles.length === roles.length
                            ? []
                            : roles.map((r) => r.id)
                        )
                      }
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Permissions</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Data Scope</th>
                  <th className="p-4">Last Modified</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRoles.length > 0 ? (
                  filteredRoles.map((role) => (
                    <motion.tr
                      key={role.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedRoles.includes(role.id)}
                          onChange={() => toggleSelectRole(role.id)}
                          className="w-4 h-4 accent-indigo-600 cursor-pointer"
                        />
                      </td>
                      <td className="p-4 font-semibold text-gray-800">{role.name}</td>
                      <td className="p-4 text-sm text-gray-600">
                        {Object.entries(role.permissions).map(([mod, ops]) => (
                          <div key={mod} className="mb-1">
                            <span className="font-medium text-gray-700">{mod}: </span>
                            {ops.length === 0 ? (
                              <span className="text-gray-400 italic">No access</span>
                            ) : (
                              ops.map((op) => (
                                <span
                                  key={op}
                                  className="inline-block bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-lg text-xs font-medium mr-1"
                                >
                                  {op}
                                </span>
                              ))
                            )}
                          </div>
                        ))}
                      </td>
                      <td className="p-4">{role.department}</td>
                      <td className="p-4">{role.dataScope}</td>
                      <td className="p-4">{role.lastModified.toLocaleString()}</td>
                      <td className="p-4">
                        <button
                          onClick={() => setSelectedRole(role)}
                          className="px-3 py-1 text-sm rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                        >
                          Edit
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="p-6 text-center text-gray-500 italic">
                      No roles found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Permissions Modal */}
      {selectedRole && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 w-full max-w-6xl shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{selectedRole.name} – Permissions</h2>
              <button
                onClick={() => setSelectedRole(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            {/* Role Metadata */}
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <input
                type="text"
                placeholder="Role Name"
                value={selectedRole.name}
                onChange={(e) =>
                  setSelectedRole({ ...selectedRole, name: e.target.value })
                }
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                placeholder="Department"
                value={selectedRole.department}
                onChange={(e) =>
                  setSelectedRole({ ...selectedRole, department: e.target.value })
                }
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                placeholder="Hierarchy"
                value={selectedRole.hierarchy}
                onChange={(e) =>
                  setSelectedRole({ ...selectedRole, hierarchy: e.target.value })
                }
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                placeholder="Data Scope"
                value={selectedRole.dataScope}
                onChange={(e) =>
                  setSelectedRole({ ...selectedRole, dataScope: e.target.value })
                }
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Tabbed Module Permissions */}
            <div className="flex gap-2 mb-4 flex-wrap">
              <button
                onClick={() => setActiveTab("All Modules")}
                className={`px-3 py-1 rounded-lg ${
                  activeTab === "All Modules" ? "bg-indigo-600 text-white" : "bg-gray-100"
                }`}
              >
                All Modules
              </button>
              {modules.map((mod) => (
                <button
                  key={mod}
                  onClick={() => setActiveTab(mod)}
                  className={`px-3 py-1 rounded-lg ${
                    activeTab === mod ? "bg-indigo-600 text-white" : "bg-gray-100"
                  }`}
                >
                  {mod}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border rounded-xl shadow-sm">
                <thead className="bg-indigo-50">
                  <tr>
                    <th className="p-3 text-left">Module</th>
                    {operations.map((op) => (
                      <th key={op} className="p-3 text-center">
                        {op}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(activeTab === "All Modules" ? modules : [activeTab]).map((mod) => (
                    <tr key={mod} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium">{mod}</td>
                      {operations.map((op) => (
                        <td key={op} className="p-3 text-center">
                          <input
                            type="checkbox"
                            checked={selectedRole.permissions[mod]?.includes(op) || false}
                            onChange={() => togglePermission(selectedRole.id, mod, op)}
                            className="w-5 h-5 accent-indigo-600 cursor-pointer"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setSelectedRole(null)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setRoles((prev) =>
                    prev.map((r) =>
                      r.id === selectedRole.id ? { ...selectedRole } : r
                    )
                  );
                  toast.success("Role saved successfully!");
                  setSelectedRole(null);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                <Save size={18} /> Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default RoleAccessManager;
