"use client";
import { motion } from "framer-motion";
import { Filter, Search, Menu, Bell, Settings } from "lucide-react";

interface NavbarProps {
  onMobileSidebarToggle: () => void;
  sidebarCollapsed: boolean;
}

const Navbar = ({ onMobileSidebarToggle, sidebarCollapsed }: NavbarProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-20 bg-white border-b border-neutral-200 shadow-sm backdrop-blur-sm"
    >
      <div className="container-responsive py-4">
        <div className="flex items-center justify-between gap-4 px-1 lg:px-4">
          {/* Left Section - Mobile Menu & Search */}
          <div className="flex items-center gap-4 flex-1 ">
            {/* Mobile Menu Button */}
            <button
              onClick={onMobileSidebarToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-primary-50 transition-colors duration-200 group"
            >
              <Menu className="h-5 w-5 text-neutral-600 group-hover:text-primary-600" />
            </button>

            {/* Search Bar */}
            <div className="relative  flex-1 max-w-md group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400 group-focus-within:text-primary-500 transition-colors duration-200" />
              <input
                type="text"
                placeholder="Search..."
                className="
                  w-full pl-10 pr-4 py-2.5
                  bg-neutral-50 border border-neutral-200 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-300 focus:bg-white
                  hover:border-primary-200 hover:bg-white
                  transition-all duration-200
                  text-sm placeholder:text-neutral-400 focus:placeholder:text-primary-400
                "
              />
            </div>
          </div>

          {/* Right Section - Actions & Profile */}
          <div className="flex items-center gap-3">
            {/* Filter Button - Hidden on mobile */}
            <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-primary-50 border border-primary-200 rounded-xl hover:bg-primary-100 transition-colors duration-200 group">
              <Filter className="h-4 w-4 text-primary-600 group-hover:text-primary-700" />
              <span className="text-primary-700 font-medium text-sm group-hover:text-primary-800">
                Filter
              </span>
            </button>

            {/* Notifications */}
            <button className="relative p-2.5 rounded-xl hover:bg-secondary-50 transition-colors duration-200 group">
              <Bell className="h-5 w-5 text-neutral-600 group-hover:text-secondary-600" />
              {/* Notification Badge */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-secondary-500 rounded-full border-2 border-white"></div>
            </button>

            {/* Settings */}
            <button className="p-2.5 rounded-xl hover:bg-neutral-100 transition-colors duration-200 group">
              <Settings className="h-5 w-5 text-neutral-600 group-hover:text-primary-600" />
            </button>

            {/* Profile Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <button className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-200">
                <span className="text-sm font-bold text-white">Z</span>
              </button>

              {/* Online Status Indicator */}
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success-500 rounded-full border-2 border-white"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
