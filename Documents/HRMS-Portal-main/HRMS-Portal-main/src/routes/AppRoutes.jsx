// AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profiles from "../pages/Profiles/Profiles";
import Tasks from "../pages/Tasks/Tasks";
import RoleAccessManager from "../pages/Permissions/RoleAccessManager";
import Projects from "../pages/projects/Projects";
import Attendance from "../pages/attendance/Attendance";
import Documents from "../pages/documents/Documents";
import Reports from "../pages/reports/Reports";
import Notifications from "../pages/notifications/Notifications";
import Settings from "../pages/settings/Settings";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/profiles" element={<Profiles />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/roles" element={<RoleAccessManager />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/documents" element={<Documents />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default AppRoutes;
