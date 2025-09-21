// src/layouts/MainLayout.jsx
import React from "react";
import Header from "../components/UI/Header";
import AppRoutes from "../routes/AppRoutes";

const MainLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
