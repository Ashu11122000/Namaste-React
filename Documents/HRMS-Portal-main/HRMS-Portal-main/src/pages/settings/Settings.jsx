// Settings.jsx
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

// Enhanced Dummy Data
const pieDatasets = {
  region: [
    { name: "North America", value: 500 },
    { name: "Europe", value: 400 },
    { name: "Asia", value: 600 },
    { name: "South America", value: 300 },
    { name: "Africa", value: 200 }
  ],
  product: [
    { name: "Product A", value: 300 },
    { name: "Product B", value: 500 },
    { name: "Product C", value: 400 },
    { name: "Product D", value: 200 },
    { name: "Product E", value: 350 }
  ]
};

const barDatasets = {
  monthly: [
    { name: "Jan", Users: 4000, Sales: 2400 },
    { name: "Feb", Users: 3200, Sales: 2100 },
    { name: "Mar", Users: 5000, Sales: 3000 },
    { name: "Apr", Users: 3800, Sales: 2700 },
    { name: "May", Users: 4200, Sales: 3500 },
    { name: "Jun", Users: 4300, Sales: 3900 }
  ],
  weekly: [
    { name: "Week 1", Users: 400, Sales: 240 },
    { name: "Week 2", Users: 350, Sales: 200 },
    { name: "Week 3", Users: 500, Sales: 300 },
    { name: "Week 4", Users: 450, Sales: 280 }
  ]
};

const lineDatasets = {
  weekly: [
    { name: "Mon", Users: 100, Sales: 200 },
    { name: "Tue", Users: 150, Sales: 220 },
    { name: "Wed", Users: 120, Sales: 180 },
    { name: "Thu", Users: 180, Sales: 240 },
    { name: "Fri", Users: 200, Sales: 300 },
    { name: "Sat", Users: 220, Sales: 280 },
    { name: "Sun", Users: 250, Sales: 320 }
  ],
  monthly: [
    { name: "Jan", Users: 4000, Sales: 2400 },
    { name: "Feb", Users: 3200, Sales: 2100 },
    { name: "Mar", Users: 5000, Sales: 3000 },
    { name: "Apr", Users: 3800, Sales: 2700 }
  ]
};

const radarDatasets = {
  productQuality: [
    { subject: "Durability", A: 120, B: 110, fullMark: 150 },
    { subject: "Design", A: 98, B: 130, fullMark: 150 },
    { subject: "Performance", A: 86, B: 130, fullMark: 150 },
    { subject: "Support", A: 99, B: 100, fullMark: 150 },
    { subject: "Flexibility", A: 85, B: 90, fullMark: 150 },
    { subject: "Cost", A: 65, B: 85, fullMark: 150 },
    { subject: "UX", A: 110, B: 120, fullMark: 150 }
  ],
  teamSkills: [
    { subject: "React", A: 120, B: 110, fullMark: 150 },
    { subject: "Node", A: 98, B: 130, fullMark: 150 },
    { subject: "Python", A: 86, B: 130, fullMark: 150 },
    { subject: "Design", A: 99, B: 100, fullMark: 150 },
    { subject: "Testing", A: 85, B: 90, fullMark: 150 },
    { subject: "DevOps", A: 65, B: 85, fullMark: 150 },
    { subject: "Communication", A: 110, B: 120, fullMark: 150 }
  ]
};

const Settings = () => {
  const [activeSection, setActiveSection] = useState("profile");

  // Chart states
  const [pieData, setPieData] = useState(pieDatasets.region);
  const [barData, setBarData] = useState(barDatasets.monthly);
  const [lineData, setLineData] = useState(lineDatasets.weekly);
  const [radarData, setRadarData] = useState(radarDatasets.productQuality);

  const [pieDatasetKey, setPieDatasetKey] = useState("region");
  const [barDatasetKey, setBarDatasetKey] = useState("monthly");
  const [lineDatasetKey, setLineDatasetKey] = useState("weekly");
  const [radarDatasetKey, setRadarDatasetKey] = useState("productQuality");

  // Profile form state
  const [profile, setProfile] = useState({ name: "John Doe", email: "john@example.com", username: "johndoe" });

  // Notification toggles
  const [notifications, setNotifications] = useState({ email: true, sms: false, push: true });

  // Privacy toggles
  const [privacy, setPrivacy] = useState({ profileVisibility: "public", searchEngineIndexing: true, dataSharing: false });

  // Account settings
  const [account, setAccount] = useState({ changePassword: "", twoFactorAuth: true });

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setPieData(prev => prev.map(d => ({ ...d, value: Math.max(50, d.value + Math.floor(Math.random() * 50 - 25)) })));
      setBarData(prev => prev.map(d => ({ ...d, Users: Math.max(1000, d.Users + Math.floor(Math.random() * 500 - 250)), Sales: Math.max(1000, d.Sales + Math.floor(Math.random() * 500 - 250)) })));
      setLineData(prev => prev.map(d => ({ ...d, Users: Math.max(100, d.Users + Math.floor(Math.random() * 50 - 25)), Sales: Math.max(100, d.Sales + Math.floor(Math.random() * 50 - 25)) })));
      setRadarData(prev => prev.map(d => ({ ...d, A: Math.max(50, d.A + Math.floor(Math.random() * 20 - 10)), B: Math.max(50, d.B + Math.floor(Math.random() * 20 - 10)) })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Left panel content
  const renderLeftContent = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-4">
            {["name", "email", "username"].map(field => (
              <div key={field}>
                <label className="block font-medium capitalize">{field}</label>
                <input
                  type={field === "email" ? "email" : "text"}
                  className="w-full border rounded px-2 py-1"
                  value={profile[field]}
                  onChange={e => setProfile({ ...profile, [field]: e.target.value })}
                />
              </div>
            ))}
          </div>
        );
      case "notifications":
        return Object.keys(notifications).map(key => (
          <label key={key} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={notifications[key]}
              onChange={e => setNotifications({ ...notifications, [key]: e.target.checked })}
              className="form-checkbox h-5 w-5 text-blue-600"
            />
            <span className="capitalize">{key} notifications</span>
          </label>
        ));
      case "privacy":
        return (
          <div className="space-y-4">
            <div>
              <span className="block font-medium mb-1">Profile Visibility</span>
              <select
                value={privacy.profileVisibility}
                onChange={e => setPrivacy({ ...privacy, profileVisibility: e.target.value })}
                className="w-full border rounded px-2 py-1"
              >
                <option value="public">Public</option>
                <option value="friends">Friends</option>
                <option value="private">Private</option>
              </select>
            </div>
            {["searchEngineIndexing", "dataSharing"].map(key => (
              <label key={key} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={privacy[key]}
                  onChange={e => setPrivacy({ ...privacy, [key]: e.target.checked })}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              </label>
            ))}
          </div>
        );
      case "account":
        return (
          <div className="space-y-4">
            <div>
              <label className="block font-medium">Change Password</label>
              <input
                type="password"
                className="w-full border rounded px-2 py-1"
                value={account.changePassword}
                onChange={e => setAccount({ ...account, changePassword: e.target.value })}
              />
            </div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={account.twoFactorAuth}
                onChange={e => setAccount({ ...account, twoFactorAuth: e.target.checked })}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <span>Enable Two-Factor Authentication</span>
            </label>
          </div>
        );
      default:
        return null;
    }
  };

  // Dataset switch handlers
  const handlePieDataset = key => { setPieDatasetKey(key); setPieData(pieDatasets[key]); };
  const handleBarDataset = key => { setBarDatasetKey(key); setBarData(barDatasets[key]); };
  const handleLineDataset = key => { setLineDatasetKey(key); setLineData(lineDatasets[key]); };
  const handleRadarDataset = key => { setRadarDatasetKey(key); setRadarData(radarDatasets[key]); };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex flex-1 overflow-auto p-4">
          {/* Left Panel */}
          <div className="w-1/2 pr-4">
            <div className="bg-white p-4 rounded-lg shadow mb-4">
              <h2 className="text-xl font-semibold mb-2">Settings Sections</h2>
              <div className="flex flex-col space-y-2">
                {["profile", "notifications", "privacy", "account"].map(sec => (
                  <button
                    key={sec}
                    className={`p-2 rounded ${activeSection === sec ? "bg-blue-500 text-white" : "bg-gray-200"}`}
                    onClick={() => setActiveSection(sec)}
                  >
                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">{renderLeftContent()}</div>
          </div>

          {/* Right Panel */}
          <div className="w-1/2 pl-4 space-y-4">
            {/* Pie Chart */}
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">User Distribution</h2>
                <select
                  value={pieDatasetKey}
                  onChange={e => handlePieDataset(e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option value="region">By Region</option>
                  <option value="product">By Product</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                    isAnimationActive
                  />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">Activity</h2>
                <select
                  value={barDatasetKey}
                  onChange={e => handleBarDataset(e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option value="monthly">Monthly</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Users" fill="#8884d8" />
                  <Bar dataKey="Sales" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">Sales Trends</h2>
                <select
                  value={lineDatasetKey}
                  onChange={e => handleLineDataset(e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={lineData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Users" stroke="#8884d8" />
                  <Line type="monotone" dataKey="Sales" stroke="#82ca9d" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Chart */}
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">Performance Radar</h2>
                <select
                  value={radarDatasetKey}
                  onChange={e => handleRadarDataset(e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option value="productQuality">Product Quality</option>
                  <option value="teamSkills">Team Skills</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <Radar name="A" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  <Radar name="B" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
