"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AuthProvider from "./AuthProvider";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-surface-secondary">
        {/* Mobile Sidebar Overlay */}
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-neutral-900/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileSidebarOpen}
          onMobileToggle={setMobileSidebarOpen}
        />

        {/* Main Content Area */}
        <div
          className={`
          min-h-screen transition-all duration-300 ease-out
          ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-80"}
        `}
        >
          {/* Navbar */}
          <Navbar
            onMobileSidebarToggle={() => setMobileSidebarOpen(true)}
            sidebarCollapsed={sidebarCollapsed}
          />

          {/* Page Content */}
          <main className="container-responsive py-6 lg:py-8 px-4 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
