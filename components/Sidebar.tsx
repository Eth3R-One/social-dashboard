"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { Users, FileText, LayoutDashboard, ChevronLeft } from "lucide-react";
import { usePathname } from "next/navigation";

const sidebarItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  { id: "posts", label: "Posts", icon: FileText, href: "/posts" },
  { id: "users", label: "Users", icon: Users, href: "/users" },
];

export default function Sidebar() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ width: sidebarCollapsed ? 80 : 280 }}
      animate={{ width: sidebarCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-slate-50 border-r border-slate-200 flex flex-col shadow-sm"
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-200">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: sidebarCollapsed ? 1 : 1 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-3"
        >
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="ml-auto p-2 rounded-lg hover:bg-slate-200 transition-colors duration-200"
          >
            <motion.div
              animate={{ rotate: sidebarCollapsed ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft className="h-4 w-4 text-slate-600" />
            </motion.div>
          </button>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {sidebarItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  pathname === item.href
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "hover:bg-slate-200 text-slate-700 hover:text-slate-900"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-white">N</span>
          </div>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 min-w-0"
            >
              <p className="text-sm font-medium text-slate-800 truncate">
                Admin User
              </p>
              <p className="text-xs text-slate-500 truncate">
                admin@zettabyte.com
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
