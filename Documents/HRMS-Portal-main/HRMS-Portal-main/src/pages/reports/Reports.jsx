import React, { useState, useEffect } from "react";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { Search, Filter, Download, FileText, FileSpreadsheet, FileCode } from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import { motion } from "framer-motion";

// Sample data
const initialBarData = [
  { name: "HR", employees: 40 },
  { name: "Finance", employees: 30 },
  { name: "IT", employees: 50 },
  { name: "Sales", employees: 70 }
];

const initialLineData = [
  { month: "Jan", joined: 5, exited: 2 },
  { month: "Feb", joined: 8, exited: 3 },
  { month: "Mar", joined: 6, exited: 4 },
  { month: "Apr", joined: 10, exited: 1 }
];

const initialPieData = [
  { name: "Permanent", value: 60 },
  { name: "Contract", value: 30 },
  { name: "Intern", value: 10 }
];

const initialFiles = [
  { name: "Employee_List", type: "csv", size: "1.2 MB" },
  { name: "Monthly_Payroll", type: "pdf", size: "800 KB" },
  { name: "Attendance", type: "xlsx", size: "950 KB" },
  { name: "Assets_Inventory", type: "pdf", size: "2 MB" },
  { name: "System_Logs", type: "txt", size: "300 KB" },
  { name: "Leave_Records", type: "csv", size: "500 KB" },
  { name: "Project_Reports", type: "pdf", size: "1.5 MB" },
];

// File icons
const getFileIcon = (type) => {
  switch (type) {
    case "pdf": return <FileText className="text-red-600 w-6 h-6" />;
    case "csv": return <FileSpreadsheet className="text-green-600 w-6 h-6" />;
    case "xlsx": return <FileSpreadsheet className="text-green-700 w-6 h-6" />;
    case "txt": return <FileCode className="text-gray-500 w-6 h-6" />;
    default: return <FileText className="text-gray-400 w-6 h-6" />;
  }
};

const Reports = () => {
  const [barData, setBarData] = useState(initialBarData);
  const [lineData, setLineData] = useState(initialLineData);
  const [pieData, setPieData] = useState(initialPieData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedDept, setSelectedDept] = useState(null);
  const [files, setFiles] = useState(initialFiles);
  const [fileFilter, setFileFilter] = useState("All");

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBarData(prev => prev.map(d => ({ ...d, employees: Math.max(0, d.employees + Math.floor(Math.random() * 3 - 1)) })));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Filtered data
  const filteredBarData = selectedDept
    ? barData.filter(d => d.name === selectedDept)
    : barData.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  const filteredFiles = fileFilter === "All" ? files : files.filter(f => f.type.toLowerCase() === fileFilter.toLowerCase());

  // Export Excel
  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredBarData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, "HRMS_Report.xlsx");
  };

  // Export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("HRMS Report", 10, 10);
    filteredBarData.forEach((d, i) => {
      doc.text(`${d.name}: ${d.employees} employees`, 10, 20 + i * 10);
    });
    doc.save("HRMS_Report.pdf");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="p-6 space-y-8 overflow-auto">

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredBarData.map(d => (
              <motion.div
                key={d.name}
                className="relative bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-3xl shadow-2xl cursor-pointer overflow-hidden hover:shadow-3xl transition-transform"
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedDept(selectedDept === d.name ? null : d.name)}
              >
                <h3 className="text-gray-100 font-semibold">{d.name}</h3>
                <p className="text-4xl font-bold mt-2">{d.employees}</p>
                <ResponsiveContainer width="100%" height={50}>
                  <LineChart data={lineData}>
                    <Line type="monotone" dataKey="joined" stroke="#ffffff" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            ))}
          </div>

          {/* Search & Filter */}
          <motion.div className="flex flex-col lg:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-lg gap-4">
            <div className="flex items-center space-x-3 flex-1">
              <Search className="text-gray-400" />
              <input
                type="text"
                placeholder="Search Department..."
                className="border-none outline-none bg-transparent text-gray-700 w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-3">
              <Filter className="text-gray-400" />
              <select
                className="border-none outline-none bg-transparent text-gray-700"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All</option>
                {barData.map(d => <option key={d.name}>{d.name}</option>)}
              </select>
              <button onClick={exportExcel} className="flex items-center gap-2 bg-indigo-600 text-white px-3 py-1 rounded-xl hover:bg-indigo-700 transition">
                <Download size={16} /> Excel
              </button>
              <button onClick={exportPDF} className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded-xl hover:bg-green-700 transition">
                <Download size={16} /> PDF
              </button>
            </div>
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div className="bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
              <h3 className="text-gray-500 mb-4 font-semibold">Employees per Department</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredBarData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="employees" fill="url(#barGradient)" onClick={d => setSelectedDept(d.name)} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div className="bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
              <h3 className="text-gray-500 mb-4 font-semibold">Monthly Join/Exit Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="joined" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="exited" stroke="#ef4444" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div className="bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
              <h3 className="text-gray-500 mb-4 font-semibold">Employee Type Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#6366f1" label />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Table */}
          <motion.div className="bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
            <h3 className="text-gray-500 mb-4 font-semibold">Employee Summary</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left table-auto border-collapse">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-4 py-2">Department</th>
                    <th className="px-4 py-2">Employees</th>
                    <th className="px-4 py-2">Permanent</th>
                    <th className="px-4 py-2">Contract</th>
                    <th className="px-4 py-2">Intern</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBarData.map(d => {
                    const pieItem = pieData.reduce((acc, item) => { acc[item.name] = item.value; return acc; }, {});
                    return (
                      <tr key={d.name} className="border-b hover:bg-gray-50 transition">
                        <td className="px-4 py-2">{d.name}</td>
                        <td className="px-4 py-2">{d.employees}</td>
                        <td className="px-4 py-2">{Math.round((pieItem["Permanent"]||0)*(d.employees/100))}</td>
                        <td className="px-4 py-2">{Math.round((pieItem["Contract"]||0)*(d.employees/100))}</td>
                        <td className="px-4 py-2">{Math.round((pieItem["Intern"]||0)*(d.employees/100))}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Files/Reports Section */}
          <motion.div className="bg-white p-6 rounded-3xl shadow-2xl space-y-4">
            <h3 className="text-gray-500 font-semibold text-lg">Reports Files</h3>
            <div className="flex items-center space-x-3 mb-4">
              <select
                className="border rounded-xl px-3 py-1 outline-none"
                value={fileFilter}
                onChange={e => setFileFilter(e.target.value)}
              >
                <option>All</option>
                <option>PDF</option>
                <option>CSV</option>
                <option>XLSX</option>
                <option>TXT</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFiles.map((file, i) => (
                <motion.div
                  key={i}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="flex items-center space-x-3">
                    {getFileIcon(file.type)}
                    <div>
                      <p className="font-semibold">{file.name}</p>
                      <p className="text-sm text-gray-500">{file.size}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 bg-indigo-600 text-white px-3 py-1 rounded-xl hover:bg-indigo-700 transition">
                    <Download size={16} /> Download
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Reports;
