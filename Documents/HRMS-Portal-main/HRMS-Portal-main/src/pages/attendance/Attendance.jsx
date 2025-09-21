import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Save, X, Search } from "lucide-react";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";
import { saveAs } from "file-saver";
import toast, { Toaster } from "react-hot-toast";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { startOfMonth, endOfMonth, eachDayOfInterval, format, isToday, startOfWeek, endOfWeek, subDays } from "date-fns";

const departments = ["HR", "IT", "Finance", "Sales"];
const statuses = ["Present", "Absent", "Late"];

const Attendance = () => {
  const [attendance, setAttendance] = useState([
    { id: 1, name: "Ashish Sharma", department: "IT", date: "2025-09-01", status: "Present", inTime: "09:00", outTime: "18:00" },
    { id: 2, name: "John Doe", department: "HR", date: "2025-09-01", status: "Absent", inTime: "-", outTime: "-" },
    { id: 3, name: "Jane Smith", department: "Finance", date: "2025-09-01", status: "Late", inTime: "09:30", outTime: "18:00" },
    { id: 4, name: "Alice", department: "Sales", date: "2025-09-02", status: "Present", inTime: "09:00", outTime: "17:00" },
    { id: 5, name: "Bob", department: "IT", date: "2025-09-02", status: "Present", inTime: "09:05", outTime: "18:00" },
    { id: 6, name: "Charlie", department: "HR", date: "2025-09-02", status: "Late", inTime: "09:20", outTime: "18:00" },
  ]);

  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedRows, setSelectedRows] = useState([]);
  const [viewMode, setViewMode] = useState("table");
  const [calendarRange, setCalendarRange] = useState("month");
  const [dayDetail, setDayDetail] = useState(null);

  const today = new Date();

  // Analytics
  const analytics = useMemo(() => {
    const todayStr = format(today, "yyyy-MM-dd");
    const todayData = attendance.filter(a => a.date === todayStr);
    const totalEmployees = [...new Set(attendance.map(a => a.name))].length;
    const totalHours = todayData.reduce((sum, a) => sum + calcHoursWorked(a.inTime, a.outTime), 0);
    const deptSummary = departments.map(dep => {
      const records = attendance.filter(a => a.department === dep && a.date === todayStr);
      return {
        department: dep,
        present: records.filter(r => r.status === "Present").length,
        absent: records.filter(r => r.status === "Absent").length,
        late: records.filter(r => r.status === "Late").length,
      };
    });
    return {
      total: totalEmployees,
      present: todayData.filter(a => a.status === "Present").length,
      absent: todayData.filter(a => a.status === "Absent").length,
      late: todayData.filter(a => a.status === "Late").length,
      avgHours: todayData.length ? (totalHours / todayData.length).toFixed(2) : 0,
      deptSummary,
    };
  }, [attendance, today]);

  // Filtered rows
  const filteredAttendance = attendance.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDept === "All" || a.department === filterDept;
    const matchesStatus = filterStatus === "All" || a.status === filterStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  // Table selection
  const toggleSelectRow = id => {
    if(selectedRows.includes(id)) setSelectedRows(selectedRows.filter(r => r !== id));
    else setSelectedRows([...selectedRows, id]);
  };

  const markStatusBulk = status => {
    if(!selectedRows.length){ toast.error("Select at least one employee!"); return; }
    setAttendance(prev => prev.map(a => selectedRows.includes(a.id) ? {...a, status} : a));
    setSelectedRows([]);
    toast.success(`Marked ${status} for selected employees`);
  };

  const exportCSV = () => {
    const headers = ["Name","Department","Date","Status","In Time","Out Time"];
    const rows = attendance.map(a => [a.name,a.department,a.date,a.status,a.inTime,a.outTime]);
    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    saveAs(new Blob([csvContent], {type:"text/csv;charset=utf-8;"}), "attendance.csv");
  };

  // Calendar data
  const monthDays = eachDayOfInterval({ start: startOfMonth(today), end: endOfMonth(today) });
  const weekDays = eachDayOfInterval({ start: startOfWeek(today, {weekStartsOn:1}), end: endOfWeek(today, {weekStartsOn:1}) });
  const displayedDays = calendarRange==="month" ? monthDays : weekDays;

  const chartData = displayedDays.map(day => {
    const dateStr = format(day,"yyyy-MM-dd");
    const records = attendance.filter(a=>a.date===dateStr);
    return {
      day: format(day,"dd MMM"),
      Present: records.filter(r=>r.status==="Present").length,
      Absent: records.filter(r=>r.status==="Absent").length,
      Late: records.filter(r=>r.status==="Late").length,
    };
  });

  const calcHoursWorked = (inTime, outTime) => {
    if(!inTime || !outTime || inTime === "-" || outTime === "-") return 0;
    const [inH,inM] = inTime.split(":").map(Number);
    const [outH,outM] = outTime.split(":").map(Number);
    return ((outH*60+outM)-(inH*60+inM))/60;
  };

  const getLast7DaysStreak = name => {
    const last7 = Array.from({length:7},(_,i)=>format(subDays(today,i),"yyyy-MM-dd"));
    return last7.map(date=>{
      const rec = attendance.find(a=>a.name===name && a.date===date);
      return rec ? rec.status : "N/A";
    }).reverse();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster position="top-right"/>
      <Sidebar/>
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header/>
        <main className="flex-1 overflow-y-auto p-6 md:p-10">

          {/* Header & View Toggle */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-900">🗓 Attendance</h1>
            <div className="flex gap-2 flex-wrap">
              <button onClick={()=>setViewMode("table")} className={`px-4 py-2 rounded-xl ${viewMode==="table"?"bg-indigo-600 text-white":"bg-gray-200 text-gray-700"}`}>Table View</button>
              <button onClick={()=>setViewMode("calendar")} className={`px-4 py-2 rounded-xl ${viewMode==="calendar"?"bg-indigo-600 text-white":"bg-gray-200 text-gray-700"}`}>Calendar View</button>
              <button onClick={exportCSV} className="px-4 py-2 bg-green-600 text-white rounded-xl">Export CSV</button>
              {viewMode==="calendar" && (
                <>
                  <button onClick={()=>setCalendarRange("month")} className={`px-3 py-2 rounded-xl ${calendarRange==="month"?"bg-indigo-600 text-white":"bg-gray-200 text-gray-700"}`}>Month</button>
                  <button onClick={()=>setCalendarRange("week")} className={`px-3 py-2 rounded-xl ${calendarRange==="week"?"bg-indigo-600 text-white":"bg-gray-200 text-gray-700"}`}>Week</button>
                </>
              )}
            </div>
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {[
              {title:"Total Employees", value:analytics.total, color:"bg-indigo-600", bgColor:"bg-indigo-100"},
              {title:"Present Today", value:analytics.present, color:"bg-green-600", bgColor:"bg-green-100"},
              {title:"Absent Today", value:analytics.absent, color:"bg-red-600", bgColor:"bg-red-100"},
              {title:"Late Today", value:analytics.late, color:"bg-yellow-500", bgColor:"bg-yellow-100"},
              {title:"Avg Hours Today", value:analytics.avgHours, color:"bg-purple-600", bgColor:"bg-purple-100"},
            ].map(card=>(
              <div key={card.title} className="bg-white p-4 rounded-2xl shadow flex flex-col justify-between">
                <div>
                  <h2 className="text-gray-500 text-sm">{card.title}</h2>
                  <p className="text-2xl font-bold">{card.value}</p>
                </div>
                <div className={`w-full h-2 ${card.bgColor} rounded-full mt-2`}>
                  <div className={`h-2 ${card.color} rounded-full`} style={{width:`${(card.value/analytics.total)*100}%`}}/>
                </div>
              </div>
            ))}
          </div>

          {/* Department Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {analytics.deptSummary.map(dep => (
              <div key={dep.department} className="bg-white p-4 rounded-2xl shadow">
                <h3 className="font-bold mb-2">{dep.department}</h3>
                <p className="text-green-600">Present: {dep.present}</p>
                <p className="text-red-600">Absent: {dep.absent}</p>
                <p className="text-yellow-500">Late: {dep.late}</p>
              </div>
            ))}
          </div>
          
          {/* Table or Calendar View */}
          {viewMode==="table" ? (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <table className="w-full border-collapse">
                <thead className="bg-gray-100 text-left">
                  <tr>
                    <th className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedRows.length === attendance.length}
                        onChange={()=>selectedRows.length===attendance.length?setSelectedRows([]):setSelectedRows(attendance.map(a=>a.id))}
                        className="w-4 h-4 accent-indigo-600 cursor-pointer"
                      />
                    </th>
                    <th className="p-4">Employee</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">In Time</th>
                    <th className="p-4">Out Time</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendance.length>0?filteredAttendance.map(a=>(
                    <motion.tr key={a.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.3}} className="border-b hover:bg-gray-50 transition">
                      <td className="p-4">
                        <input type="checkbox" checked={selectedRows.includes(a.id)} onChange={()=>toggleSelectRow(a.id)} className="w-4 h-4 accent-indigo-600 cursor-pointer"/>
                      </td>
                      <td className="p-4 font-semibold text-gray-800">{a.name}</td>
                      <td className="p-4 text-gray-600">{a.department}</td>
                      <td className="p-4 text-gray-600">{a.date}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${a.status==="Present"?"bg-green-100 text-green-700":a.status==="Absent"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700"}`}>{a.status}</span>
                      </td>
                      <td className="p-4">{a.inTime}</td>
                      <td className="p-4">{a.outTime}</td>
                      <td className="p-4">
                        <button onClick={()=>setSelectedAttendance(a)} className="px-3 py-1 text-sm rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Edit</button>
                      </td>
                    </motion.tr>
                  )):<tr><td colSpan="8" className="p-6 text-center text-gray-500 italic">No records found.</td></tr>}
                </tbody>
              </table>
            </div>
          ) : (
            <>
              {/* Calendar View */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {displayedDays.map(day => {
                  const dateStr = format(day,"yyyy-MM-dd");
                  const records = attendance.filter(a => a.date===dateStr);
                  const present = records.filter(r=>r.status==="Present").length;
                  const absent = records.filter(r=>r.status==="Absent").length;
                  const late = records.filter(r=>r.status==="Late").length;
                  return (
                    <div key={dateStr} onClick={()=>setDayDetail({date:dateStr,records})} className={`p-2 rounded-xl border cursor-pointer ${isToday(day)?"border-indigo-600":"border-gray-200"}`}>
                      <p className="text-xs font-medium">{format(day,"dd MMM")}</p>
                      <div className="flex gap-1 mt-1">
                        {present>0 && <span className="w-2 h-2 bg-green-600 rounded-full" title={`${present} Present`}></span>}
                        {absent>0 && <span className="w-2 h-2 bg-red-600 rounded-full" title={`${absent} Absent`}></span>}
                        {late>0 && <span className="w-2 h-2 bg-yellow-500 rounded-full" title={`${late} Late`}></span>}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Daily Summary Chart */}
              <div className="bg-white p-4 rounded-2xl shadow mb-6">
                <h2 className="font-bold mb-4">Daily Attendance Summary</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="day" tick={{fontSize:12}}/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="Present" fill="#16a34a"/>
                    <Bar dataKey="Absent" fill="#dc2626"/>
                    <Bar dataKey="Late" fill="#eab308"/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {/* Add/Edit Modal */}
          {selectedAttendance && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
              <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="bg-white rounded-2xl p-6 w-full max-w-3xl shadow-2xl overflow-y-auto max-h-[90vh]">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">{selectedAttendance.id?"Edit Attendance":"Add Attendance"}</h2>
                  <button onClick={()=>setSelectedAttendance(null)} className="p-2 rounded-lg hover:bg-gray-100"><X size={22}/></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Employee Name" value={selectedAttendance.name} onChange={e=>setSelectedAttendance({...selectedAttendance,name:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                  <select value={selectedAttendance.department} onChange={e=>setSelectedAttendance({...selectedAttendance,department:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select Department</option>
                    {departments.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                  <input type="date" value={selectedAttendance.date} onChange={e=>setSelectedAttendance({...selectedAttendance,date:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                  <select value={selectedAttendance.status} onChange={e=>setSelectedAttendance({...selectedAttendance,status:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {statuses.map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                  <input type="time" value={selectedAttendance.inTime} onChange={e=>setSelectedAttendance({...selectedAttendance,inTime:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                  <input type="time" value={selectedAttendance.outTime} onChange={e=>setSelectedAttendance({...selectedAttendance,outTime:e.target.value})} className="px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button onClick={()=>setSelectedAttendance(null)} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">Cancel</button>
                  <button onClick={()=>{
                    setAttendance(prev=>{
                      const exists = prev.find(a=>a.id===selectedAttendance.id);
                      if(exists) return prev.map(a=>a.id===selectedAttendance.id?selectedAttendance:a);
                      return [...prev,{...selectedAttendance,id:Date.now()}];
                    });
                    setSelectedAttendance(null);
                    toast.success("Attendance saved!");
                  }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"><Save size={18}/> Save</button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Day Drill-Down Modal */}
          {dayDetail && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
              <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="bg-white rounded-2xl p-6 w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Attendance on {dayDetail.date}</h2>
                  <button onClick={()=>setDayDetail(null)} className="p-2 rounded-lg hover:bg-gray-100"><X size={22}/></button>
                </div>
                {dayDetail.records.map(emp=>(
                  <div key={emp.id} className="mb-4 p-3 border rounded-xl bg-gray-50">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-semibold">{emp.name} - {emp.department}</p>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${emp.status==="Present"?"bg-green-100 text-green-700":emp.status==="Absent"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700"}`}>{emp.status}</span>
                    </div>
                    <p className="text-sm text-gray-600">Hours Worked: {calcHoursWorked(emp.inTime, emp.outTime)} hrs</p>
                    <div className="text-xs text-gray-500 mt-1 mb-2">Last 7 Days: {getLast7DaysStreak(emp.name).join(" | ")}</div>
                    <ResponsiveContainer width="100%" height={50}>
                      <BarChart data={getLast7DaysStreak(emp.name).map((s,i)=>({day:`D-${7-i}`,Present:s==="Present"?1:0,Absent:s==="Absent"?1:0,Late:s==="Late"?1:0}))}>
                        <Bar dataKey="Present" fill="#16a34a"/>
                        <Bar dataKey="Absent" fill="#dc2626"/>
                        <Bar dataKey="Late" fill="#eab308"/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ))}
              </motion.div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Attendance;
