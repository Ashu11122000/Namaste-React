// Notifications.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";
import {
  Bell,
  CheckCircle,
  XCircle,
  Search,
  MoreVertical,
  Download,
  Trash2,
  Settings,
  Archive,
  UserCheck,
  UserX,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";


const initialNotifications = [
  {
    id: 1,
    user: "John Doe",
    avatar: "https://i.pravatar.cc/40?img=1",
    role: "Employee",
    title: "New Leave Request",
    message: "John Doe applied for 3 days leave starting Oct 2.",
    type: "info",
    priority: "High",
    category: "HR",
    read: false,
    status: "pending", // pending / approved / rejected / acknowledged
    time: "2 hrs ago",
    date: new Date(),
    actions: ["Approve Leave", "Reject Leave"],
  },
  {
    id: 2,
    user: "Payroll Bot",
    avatar: "https://i.pravatar.cc/40?img=2",
    role: "System",
    title: "Payroll Processed",
    message: "September payroll has been processed successfully.",
    type: "success",
    priority: "Medium",
    category: "Finance",
    read: true,
    status: "acknowledged",
    time: "1 day ago",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    actions: ["View Payroll"],
  },
  {
    id: 3,
    user: "Alice",
    avatar: "https://i.pravatar.cc/40?img=3",
    role: "Manager",
    title: "Expense Claim Submitted",
    message: "Alice submitted a claim for travel expenses of $420.",
    type: "warning",
    priority: "Critical",
    category: "Finance",
    read: false,
    status: "pending",
    time: "5 hrs ago",
    date: new Date(new Date().setDate(new Date().getDate() - 2)),
    actions: ["Approve Expense", "Reject Expense"],
  },
  {
    id: 4,
    user: "HR Dept",
    avatar: "https://i.pravatar.cc/40?img=4",
    role: "Admin",
    title: "Policy Update",
    message: "New HR policies uploaded to portal. Please review.",
    type: "warning",
    priority: "Low",
    category: "HR",
    read: false,
    status: "pending",
    time: "3 days ago",
    date: new Date(new Date().setDate(new Date().getDate() - 3)),
    actions: ["View Policy"],
  },
  {
    id: 5,
    user: "IT Team",
    avatar: "https://i.pravatar.cc/40?img=5",
    role: "IT",
    title: "Server Maintenance",
    message: "System maintenance scheduled this weekend (Sat 1 AM).",
    type: "danger",
    priority: "Critical",
    category: "System",
    read: true,
    status: "acknowledged",
    time: "10 days ago",
    date: new Date(new Date().setDate(new Date().getDate() - 10)),
    actions: ["Acknowledge"],
  },
];

const typeColors = {
  info: "bg-blue-100 text-blue-700",
  success: "bg-green-100 text-green-700",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-red-100 text-red-700",
};

const priorityColors = {
  Low: "bg-gray-100 text-gray-600",
  Medium: "bg-blue-100 text-blue-600",
  High: "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700 font-bold",
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  acknowledged: "bg-blue-100 text-blue-700",
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [newNotificationPulse, setNewNotificationPulse] = useState(false);

  // filters
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all"); // read/unread/all
  const [sortOrder, setSortOrder] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  // UI states
  const [expandedCard, setExpandedCard] = useState(null); // id or null
  const [cardMenuOpen, setCardMenuOpen] = useState(null); // id or null

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Toggle read/unread
  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => {
        if (n.id === id) {
          const updated = { ...n, read: !n.read };
          toast.success(
            `${updated.read ? "Marked as read" : "Marked as unread"}: ${n.title}`
          );
          return updated;
        }
        return n;
      })
    );
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  // Clear all (with confirmation)
  const clearAll = () => {
    const ok = window.confirm("Clear ALL notifications? This cannot be undone.");
    if (!ok) return;
    setNotifications([]);
    toast.success("All notifications cleared");
  };

  // Export current filtered view to CSV
  const exportToCSV = (rows = notifications) => {
    if (!rows || rows.length === 0) {
      toast.error("No notifications to export");
      return;
    }
    const headers = [
      "id",
      "user",
      "role",
      "title",
      "message",
      "type",
      "priority",
      "category",
      "read",
      "status",
      "time",
      "date",
    ];
    const csv = [
      headers.join(","),
      ...rows.map((r) =>
        [
          r.id,
          `"${(r.user || "").replace(/"/g, '""')}"`,
          r.role,
          `"${(r.title || "").replace(/"/g, '""')}"`,
          `"${(r.message || "").replace(/"/g, '""')}"`,
          r.type,
          r.priority,
          r.category,
          r.read,
          r.status,
          `"${r.time}"`,
          `"${r.date.toISOString()}"`,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const filename = `notifications_export_${new Date().toISOString()}.csv`;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rows.length} notifications`);
  };

  // Add new notification dynamically
  const addNotification = (notification) => {
    setNotifications((prev) => [notification, ...prev]);
    toast.success(`New notification: ${notification.title}`);
    setNewNotificationPulse(true);
    setDropdownOpen(true);
  };

  // Quick Action handler
  const handleAction = (action, n) => {
    // simulate server action for Approve/Reject/Acknowledge
    if (/approve/i.test(action)) {
      setNotifications((prev) =>
        prev.map((x) => (x.id === n.id ? { ...x, status: "approved", read: true } : x))
      );
      toast.success(`Approved: ${n.title}`);
      return;
    }
    if (/reject/i.test(action)) {
      setNotifications((prev) =>
        prev.map((x) => (x.id === n.id ? { ...x, status: "rejected", read: true } : x))
      );
      toast.success(`Rejected: ${n.title}`);
      return;
    }
    if (/acknowledge/i.test(action)) {
      setNotifications((prev) =>
        prev.map((x) =>
          x.id === n.id ? { ...x, status: "acknowledged", read: true } : x
        )
      );
      toast.success(`Acknowledged: ${n.title}`);
      return;
    }

    // default / custom actions
    toast.success(`${action} executed for: ${n.title}`);
  };

  // Bulk actions (simple simulated)
  const bulkAction = (actionType) => {
    const keyword = /expense/i.test(actionType) ? "expense" : /leave/i.test(actionType) ? "leave" : null;
    const affected = keyword ? notifications.filter((n) => n.title.toLowerCase().includes(keyword)) : [];
    if (affected.length === 0) {
      toast.error(`No matching notifications for "${actionType}"`);
      return;
    }
    // Example: Approve all matching
    if (/approve/i.test(actionType)) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.title.toLowerCase().includes(keyword) ? { ...n, status: "approved", read: true } : n
        )
      );
    } else if (/reject/i.test(actionType)) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.title.toLowerCase().includes(keyword) ? { ...n, status: "rejected", read: true } : n
        )
      );
    }
    toast.success(`${actionType} applied to ${affected.length} requests`);
  };

  // Auto-simulate new notifications every 30s (demo)
  useEffect(() => {
    const interval = setInterval(() => {
      const random = {
        id: Date.now(),
        user: "System Bot",
        avatar: "https://i.pravatar.cc/40?img=7",
        role: "System",
        title: "System Alert",
        message: "Background process completed successfully.",
        type: "success",
        priority: "Medium",
        category: "System",
        read: false,
        status: "pending",
        time: "Just now",
        date: new Date(),
        actions: ["View Details"],
      };
      addNotification(random);
    }, 30000);

    return () => clearInterval(interval);
  }, []); // eslint-disable-line

  // Reset pulse
  useEffect(() => {
    if (newNotificationPulse) {
      const timer = setTimeout(() => setNewNotificationPulse(false), 700);
      return () => clearTimeout(timer);
    }
  }, [newNotificationPulse]);

  // Apply filters & search & sort
  const filteredAndSorted = notifications
    .filter((n) => (filterType === "all" ? true : n.type === filterType))
    .filter((n) =>
      filterStatus === "all" ? true : filterStatus === "read" ? n.read : !n.read
    )
    .filter((n) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        (n.title || "").toLowerCase().includes(q) ||
        (n.message || "").toLowerCase().includes(q) ||
        (n.user || "").toLowerCase().includes(q) ||
        (n.category || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => (sortOrder === "newest" ? b.date - a.date : a.date - b.date));

  // Per-card approve/reject helper
  const approveCard = (id) => {
    const n = notifications.find((x) => x.id === id);
    if (!n) return;
    handleAction("Approve", n);
  };
  const rejectCard = (id) => {
    const n = notifications.find((x) => x.id === id);
    if (!n) return;
    handleAction("Reject", n);
  };

  // Toggle expand details
  const toggleExpand = (id) => setExpandedCard((prev) => (prev === id ? null : id));

  // Export filtered
  const handleExportFiltered = () => exportToCSV(filteredAndSorted);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <Toaster position="top-right" reverseOrder={false} />

        <main className="p-6 flex-1 overflow-y-auto space-y-8">
          {/* Header Row */}
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Notifications Center</h2>

            <div className="flex items-center gap-3 relative">
              <button
                onClick={handleExportFiltered}
                className="flex items-center gap-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 text-sm"
                title="Export filtered"
              >
                <Download className="h-4 w-4" /> Export
              </button>

              <button
                onClick={() => clearAll()}
                className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                <Trash2 className="h-4 w-4" /> Clear All
              </button>

              <motion.div
                animate={newNotificationPulse ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative cursor-pointer"
                onClick={() => setDropdownOpen((s) => !s)}
                aria-expanded={dropdownOpen}
              >
                <Bell className="w-6 h-6 text-gray-800" />
                {unreadCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                  >
                    {unreadCount}
                  </motion.div>
                )}
              </motion.div>

              {/* Bell Dropdown */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    key="dropdown"
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="absolute right-0 top-12 w-96 bg-white shadow-2xl rounded-lg overflow-hidden max-h-[560px] z-50"
                  >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                      <div>
                        <span className="font-semibold text-gray-800">Notifications</span>
                        <div className="text-xs text-gray-500">{unreadCount} unread</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={markAllAsRead}
                          className="text-blue-600 text-sm hover:underline"
                        >
                          Mark All as Read
                        </button>
                        <button
                          onClick={() => {
                            if (notifications.length === 0) {
                              toast.error("No notifications to clear");
                              return;
                            }
                            clearAll();
                          }}
                          className="text-red-600 text-sm hover:underline"
                        >
                          Clear All
                        </button>
                        <button
                          onClick={() => exportToCSV(filteredAndSorted)}
                          className="text-gray-700 text-sm hover:underline"
                        >
                          Export
                        </button>
                        <button
                          onClick={() => {
                            toast("Opening notification settings...");
                            setDropdownOpen(false);
                          }}
                          className="text-gray-700 text-sm hover:underline"
                        >
                          Settings
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-gray-100 max-h-[460px] overflow-y-auto">
                      {notifications.length === 0 && (
                        <div className="p-4 text-center text-gray-500">No notifications</div>
                      )}

                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`flex px-4 py-3 hover:bg-gray-50 transition ${
                            n.read ? "" : "bg-white"
                          }`}
                        >
                          <img src={n.avatar} alt={n.user} className="w-10 h-10 rounded-full" />
                          <div className="flex-1 ml-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold text-gray-800 text-sm">{n.title}</p>
                                  <span className={`text-xs px-2 py-0.5 rounded ${statusColors[n.status] || "bg-gray-100 text-gray-700"}`}>
                                    {n.status}
                                  </span>
                                </div>
                                <p className="text-gray-600 text-xs">{n.message}</p>
                                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-2">
                                  {n.read ? (
                                    <CheckCircle
                                      className="text-green-500 cursor-pointer"
                                      onClick={() => toggleRead(n.id)}
                                    />
                                  ) : (
                                    <XCircle
                                      className="text-red-500 cursor-pointer"
                                      onClick={() => toggleRead(n.id)}
                                    />
                                  )}

                                  <div className="relative">
                                    <MoreVertical
                                      className="h-4 w-4 text-gray-400 cursor-pointer"
                                      onClick={() => setCardMenuOpen((s) => (s === n.id ? null : n.id))}
                                    />
                                    <AnimatePresence>
                                      {cardMenuOpen === n.id && (
                                        <motion.div
                                          initial={{ opacity: 0, y: -6 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          exit={{ opacity: 0, y: -6 }}
                                          transition={{ duration: 0.15 }}
                                          className="absolute right-0 top-6 w-36 bg-white border rounded shadow-md z-50"
                                        >
                                          <button
                                            onClick={() => {
                                              handleAction("View Details", n);
                                              setCardMenuOpen(null);
                                            }}
                                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                                          >
                                            View Details
                                          </button>
                                          <button
                                            onClick={() => {
                                              handleAction("Approve", n);
                                              setCardMenuOpen(null);
                                            }}
                                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                                          >
                                            <UserCheck className="h-4 w-4" /> Approve
                                          </button>
                                          <button
                                            onClick={() => {
                                              handleAction("Reject", n);
                                              setCardMenuOpen(null);
                                            }}
                                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                                          >
                                            <UserX className="h-4 w-4" /> Reject
                                          </button>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                </div>

                                <div className="text-xs text-gray-400">{n.user}</div>
                              </div>
                            </div>

                            {/* action buttons in dropdown */}
                            <div className="flex gap-2 mt-3">
                              {n.actions?.map((action, i) => (
                                <button
                                  key={i}
                                  onClick={() => handleAction(action, n)}
                                  className="px-2 py-1 text-xs truncate bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                                >
                                  {action}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bulk Actions */}
          <div className="bg-white shadow-md rounded-lg p-4 flex gap-3">
            <button
              onClick={() => bulkAction("Approve All Expenses")}
              className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
            >
              Approve All Expenses
            </button>
            <button
              onClick={() => bulkAction("Reject All Expenses")}
              className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
            >
              Reject All Expenses
            </button>
            <button
              onClick={() => bulkAction("Approve All Leave Requests")}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Approve All Leave Requests
            </button>
            <button
              onClick={() => bulkAction("Reject All Leave Requests")}
              className="px-3 py-1 text-sm bg-orange-500 text-white rounded hover:bg-orange-600"
            >
              Reject All Leave Requests
            </button>
          </div>

          {/* Main content: Filters + Table + Cards */}
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-700">All Notifications</h2>
              <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1 border rounded text-sm w-56 focus:ring focus:ring-blue-200"
                  />
                </div>

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-1 border rounded text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="info">Info</option>
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="danger">Danger</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-1 border rounded text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="read">Read</option>
                  <option value="unread">Unread</option>
                </select>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="px-3 py-1 border rounded text-sm"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <button
                  onClick={markAllAsRead}
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Mark All as Read
                </button>
                <button
                  onClick={() => exportToCSV(filteredAndSorted)}
                  className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300"
                  title="Export filtered"
                >
                  <Download className="h-4 w-4 inline-block" /> Export Filter
                </button>
              </div>
            </div>

            {/* Table view */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                    <th className="px-4 py-2">User</th>
                    <th className="px-4 py-2">Title</th>
                    <th className="px-4 py-2">Message</th>
                    <th className="px-4 py-2">Type</th>
                    <th className="px-4 py-2">Priority</th>
                    <th className="px-4 py-2">Category</th>
                    <th className="px-4 py-2">Time</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAndSorted.map((n) => (
                    <tr key={n.id} className="border-b hover:bg-gray-50 text-sm align-top">
                      <td className="px-4 py-3 flex items-center gap-2">
                        <img src={n.avatar} alt={n.user} className="w-8 h-8 rounded-full" />
                        <div>
                          <p className="font-medium">{n.user}</p>
                          <p className="text-xs text-gray-500">{n.role}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium">{n.title}</td>
                      <td className="px-4 py-3">{n.message}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded ${typeColors[n.type] || "bg-gray-100 text-gray-700"}`}>
                          {n.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded ${priorityColors[n.priority] || "bg-gray-100 text-gray-700"}`}>
                          {n.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">{n.category}</td>
                      <td className="px-4 py-3">{n.time}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded ${statusColors[n.status] || "bg-gray-100 text-gray-700"}`}>
                          {n.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 flex items-center gap-2">
                        <button
                          onClick={() => toggleExpand(n.id)}
                          className="text-sm text-blue-600 hover:underline"
                        >
                          {expandedCard === n.id ? "Collapse" : "Details"}
                        </button>
                        <button
                          onClick={() => toggleRead(n.id)}
                          className="text-sm text-gray-600 hover:underline"
                        >
                          {n.read ? "Mark Unread" : "Mark Read"}
                        </button>
                        <MoreVertical className="h-4 w-4 text-gray-400 cursor-pointer" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredAndSorted.length === 0 && (
                <div className="text-center text-gray-500 py-6">No notifications found.</div>
              )}
            </div>

            {/* Cards grid (detailed interactive cards) */}
            <div className="p-4 border-t">
              <h3 className="text-lg font-semibold mb-3">Notification Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAndSorted.map((n) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className={`bg-white shadow rounded-lg p-4 flex flex-col gap-3 border ${
                      n.read ? "opacity-90" : "ring-1 ring-blue-50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={n.avatar} alt={n.user} className="w-12 h-12 rounded-full" />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{n.user}</p>
                            <span className="text-xs text-gray-500">{n.role}</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${statusColors[n.status] || "bg-gray-100 text-gray-700"}`}>
                              {n.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{n.title}</p>
                          <p className="text-xs text-gray-400">{n.time}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          {n.read ? (
                            <CheckCircle
                              className="text-green-500 cursor-pointer"
                              onClick={() => toggleRead(n.id)}
                            />
                          ) : (
                            <XCircle
                              className="text-red-500 cursor-pointer"
                              onClick={() => toggleRead(n.id)}
                            />
                          )}

                          <div className="relative">
                            <MoreVertical
                              className="h-5 w-5 text-gray-400 cursor-pointer"
                              onClick={() => setCardMenuOpen((s) => (s === n.id ? null : n.id))}
                            />
                            <AnimatePresence>
                              {cardMenuOpen === n.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  transition={{ duration: 0.12 }}
                                  className="absolute right-0 top-6 w-36 bg-white border rounded shadow-md z-50"
                                >
                                  <button
                                    onClick={() => {
                                      handleAction("View Details", n);
                                      setCardMenuOpen(null);
                                    }}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                                  >
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => {
                                      approveCard(n.id);
                                      setCardMenuOpen(null);
                                    }}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                                  >
                                    <UserCheck className="h-4 w-4" /> Approve
                                  </button>
                                  <button
                                    onClick={() => {
                                      rejectCard(n.id);
                                      setCardMenuOpen(null);
                                    }}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                                  >
                                    <UserX className="h-4 w-4" /> Reject
                                  </button>
                                  <button
                                    onClick={() => {
                                      setNotifications((prev) => prev.filter((x) => x.id !== n.id));
                                      toast.success(`Deleted: ${n.title}`);
                                      setCardMenuOpen(null);
                                    }}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                                  >
                                    Delete
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded ${typeColors[n.type] || "bg-gray-100 text-gray-700"}`}>
                          {n.type}
                        </span>
                      </div>
                    </div>

                    <div className="text-sm text-gray-700">{n.message}</div>

                    {/* Expanded details */}
                    <AnimatePresence initial={false}>
                      {expandedCard === n.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden text-sm text-gray-600"
                        >
                          <div className="mt-2">
                            <p>
                              <span className="font-semibold">Category:</span> {n.category}
                            </p>
                            <p>
                              <span className="font-semibold">Priority:</span> {n.priority}
                            </p>
                            <p>
                              <span className="font-semibold">Date:</span>{" "}
                              {n.date.toLocaleString()}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-2 mt-2">
                      {/* Approve / Reject quick actions */}
                      <button
                        onClick={() => approveCard(n.id)}
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                        disabled={n.status === "approved"}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectCard(n.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        disabled={n.status === "rejected"}
                      >
                        Reject
                      </button>

                      {/* Custom actions */}
                      {n.actions?.map((a, i) => (
                        <button
                          key={i}
                          onClick={() => handleAction(a, n)}
                          className="px-2 py-1 text-xs truncate bg-gray-100 rounded hover:bg-gray-200"
                        >
                          {a}
                        </button>
                      ))}

                      <div className="ml-auto text-xs text-gray-400">{n.time}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Add Notification Manually (ultra-dynamic, premium) */}
          <div className="bg-white shadow-md rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Add Notification</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const newN = {
                  id: Date.now(),
                  user: form.user.value || "Unknown",
                  avatar: "https://i.pravatar.cc/40?img=8",
                  role: form.role.value || "Member",
                  title: form.title.value || "New Notification",
                  message: form.message.value || "",
                  type: form.type.value || "info",
                  priority: form.priority.value || "Low",
                  category: form.category.value || "General",
                  read: false,
                  status: "pending",
                  time: "Just now",
                  date: new Date(),
                  actions: ["View"],
                };
                addNotification(newN);
                form.reset();
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input name="user" placeholder="User" className="border px-3 py-1 rounded" required />
              <input name="role" placeholder="Role" className="border px-3 py-1 rounded" required />
              <input name="title" placeholder="Title" className="border px-3 py-1 rounded" required />
              <input name="message" placeholder="Message" className="border px-3 py-1 rounded" required />
              <select name="type" className="border px-3 py-1 rounded">
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="danger">Danger</option>
              </select>
              <select name="priority" className="border px-3 py-1 rounded">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
              <input name="category" placeholder="Category" className="border px-3 py-1 rounded" required />
              <button type="submit" className="col-span-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Add Notification (Premium)
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Notifications;
