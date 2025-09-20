"use client";
import { motion } from "framer-motion";
import { Filter, Search, Menu, Settings } from "lucide-react";
import AuthStatus from "./AuthStatus";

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
              className="lg:hidden p-3 rounded-lg hover:bg-primary-50 transition-colors duration-200 group min-h-[44px] min-w-[44px] touch-manipulation active:bg-primary-100"
            >
              <Menu className="h-5 w-5 text-neutral-600 group-hover:text-primary-600" />
            </button>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400 group-focus-within:text-primary-500 transition-colors duration-200" />
              <input
                type="text"
                placeholder="Search..."
                className="
                  w-full pl-10 pr-4 py-3 min-h-[44px]
                  bg-neutral-50 border border-neutral-200 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-300 focus:bg-white
                  hover:border-primary-200 hover:bg-white
                  transition-all duration-200
                  text-sm placeholder:text-neutral-400 focus:placeholder:text-primary-400
                  touch-manipulation
                "
              />
            </div>
          </div>

          {/* Right Section - Actions & Profile */}
          {/* Authentication Status */}
          <AuthStatus />
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
