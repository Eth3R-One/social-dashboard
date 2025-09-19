"use client";
import { motion } from "framer-motion";
import { Filter, Search } from "lucide-react";

const Navbar = () => {
  return (
    <div>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-slate-200 p-6 shadow-sm"
      >
        <div className="flex items-center justify-end gap-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 capitalize"></h2>
            <p className="text-slate-600 mt-1"></p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 w-64 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors duration-200">
              <Filter className="h-4 w-4 text-slate-600" />
              <span className="text-slate-700 font-medium">Filter</span>
            </button>
          </div>
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow"
          >
            Z
          </motion.div>
        </div>
      </motion.header>
    </div>
  );
};

export default Navbar;
