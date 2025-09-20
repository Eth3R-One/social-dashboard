"use client";
import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  FileText,
  LayoutDashboard,
  ChevronLeft,
  X,
  User,
} from "lucide-react";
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
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileToggle: (open: boolean) => void;
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileToggle,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        initial={{ width: collapsed ? 80 : 320 }}
        animate={{ width: collapsed ? 80 : 320 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex h-screen fixed top-0 left-0 z-30 surface-elevated border-r border-neutral-200 shadow-card flex-col overflow-hidden"
      >
        {/* Logo & Toggle */}
        <div className="p-5 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <span className="text-sm font-bold text-white">Z</span>
                  </div>
                  <h1 className="text-lg font-bold text-neutral-900">
                    Dashboard
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={onToggleCollapse}
              className="p-2 rounded-lg hover:bg-neutral-100 transition-colors duration-200"
            >
              <motion.div
                animate={{ rotate: collapsed ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronLeft className="h-5 w-5 text-neutral-600" />
              </motion.div>
            </button>
          </div>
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
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium
                    transition-all duration-200 group relative
                    ${
                      pathname === item.href
                        ? "bg-green-500 text-primary-700v text-white border-r-4 border-primary-500"
                        : "text-neutral-700 hover:bg-neutral-50 hover:text-primary-600"
                    }
                  `}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="truncate"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Tooltip for collapsed state */}
                  {collapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-neutral-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-neutral-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-white">A</span>
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 min-w-0"
                >
                  <p className="text-sm font-medium text-neutral-800 truncate">
                    Admin User
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    admin@dashboard.com
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden fixed top-0 left-0 z-50 w-80 h-screen surface-elevated border-r border-neutral-200 shadow-floating flex flex-col overflow-hidden"
          >
            {/* Mobile Header */}
            <div className="p-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <span className="text-sm font-bold text-white">Z</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-neutral-900">
                      Dashboard
                    </h1>
                  </div>
                </div>

                <button
                  onClick={() => onMobileToggle(false)}
                  className="p-2 rounded-lg hover:bg-neutral-100 transition-colors duration-200"
                >
                  <X className="h-5 w-5 text-neutral-600" />
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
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
                      onClick={() => onMobileToggle(false)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium
                        transition-all duration-200
                        ${
                          pathname === item.href
                            ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                            : "hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900"
                        }
                      `}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </nav>

            {/* Mobile User Profile */}
            <div className="p-4 border-t border-neutral-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">A</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">
                    Admin User
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    admin@dashboard.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
